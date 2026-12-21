import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_NAME_LENGTH = 120;
const MAX_EMAIL_LENGTH = 254;
const MAX_OPTIONAL_FIELD_LENGTH = 160;
const MIN_MESSAGE_LENGTH = 5;
const MAX_MESSAGE_LENGTH = 5000;

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateLimitStore = new Map<string, number[]>();

function escapeHtml(value: string): string {
    return value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function stripHeaderBreaks(value: string): string {
    return value.replace(/[\r\n]+/g, ' ').trim();
}

function cleanOptionalField(value: unknown): string {
    if (typeof value !== 'string') return '';
    return stripHeaderBreaks(value).slice(0, MAX_OPTIONAL_FIELD_LENGTH);
}

function getClientIp(request: Request): string {
    const forwardedFor = request.headers.get('x-forwarded-for');
    if (forwardedFor) {
        return forwardedFor.split(',')[0].trim();
    }
    return request.headers.get('x-real-ip')?.trim() || 'unknown';
}

function isRateLimited(ip: string): boolean {
    const now = Date.now();
    const recent = (rateLimitStore.get(ip) || []).filter(
        (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS
    );

    if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
        rateLimitStore.set(ip, recent);
        return true;
    }

    recent.push(now);
    rateLimitStore.set(ip, recent);

    if (rateLimitStore.size > 1000) {
        for (const [key, timestamps] of rateLimitStore.entries()) {
            const active = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
            if (active.length === 0) {
                rateLimitStore.delete(key);
            } else {
                rateLimitStore.set(key, active);
            }
        }
    }

    return false;
}

export async function POST(request: Request) {
    try {
        const ip = getClientIp(request);
        if (isRateLimited(ip)) {
            return NextResponse.json(
                { error: 'Trop de demandes envoyées. Veuillez patienter quelques minutes avant de réessayer.' },
                { status: 429 }
            );
        }

        const body = await request.json().catch(() => null);
        if (!body || typeof body !== 'object') {
            return NextResponse.json(
                { error: 'Requête invalide.' },
                { status: 400 }
            );
        }

        const {
            name,
            email,
            message,
            website,
            company,
            phone,
            videoType,
            desiredDate,
            location,
            attendees,
            networks,
            frequency,
            budget,
            source,
        } = body as Record<string, unknown>;

        // Honeypot check: bots often fill hidden fields
        if (typeof website === 'string' && website.trim().length > 0) {
            return NextResponse.json(
                { message: 'Email envoyé avec succès.' },
                { status: 200 }
            );
        }

        if (
            typeof name !== 'string' ||
            typeof email !== 'string' ||
            typeof message !== 'string'
        ) {
            return NextResponse.json(
                { error: 'Tous les champs obligatoires sont requis.' },
                { status: 400 }
            );
        }

        const cleanName = stripHeaderBreaks(name);
        const cleanEmail = stripHeaderBreaks(email);
        const cleanMessage = message.trim();

        const cleanCompany = cleanOptionalField(company);
        const cleanPhone = cleanOptionalField(phone);
        const cleanVideoType = cleanOptionalField(videoType);
        const cleanDesiredDate = cleanOptionalField(desiredDate);
        const cleanLocation = cleanOptionalField(location);
        const cleanAttendees = cleanOptionalField(attendees);
        const cleanNetworks = cleanOptionalField(networks);
        const cleanFrequency = cleanOptionalField(frequency);
        const cleanBudget = cleanOptionalField(budget);
        const cleanSource = cleanOptionalField(source);

        if (!cleanName || !cleanEmail || !cleanMessage) {
            return NextResponse.json(
                { error: 'Tous les champs obligatoires sont requis.' },
                { status: 400 }
            );
        }

        if (cleanName.length > MAX_NAME_LENGTH) {
            return NextResponse.json(
                { error: `Le nom ne doit pas dépasser ${MAX_NAME_LENGTH} caractères.` },
                { status: 400 }
            );
        }

        if (cleanEmail.length > MAX_EMAIL_LENGTH || !EMAIL_REGEX.test(cleanEmail)) {
            return NextResponse.json(
                { error: 'Veuillez renseigner une adresse email valide.' },
                { status: 400 }
            );
        }

        if (cleanMessage.length < MIN_MESSAGE_LENGTH || cleanMessage.length > MAX_MESSAGE_LENGTH) {
            return NextResponse.json(
                { error: `Le message doit contenir entre ${MIN_MESSAGE_LENGTH} et ${MAX_MESSAGE_LENGTH} caractères.` },
                { status: 400 }
            );
        }

        if (!process.env.SMTP_USER || !process.env.SMTP_PASSWORD) {
            console.error('Configuration SMTP manquante (SMTP_USER / SMTP_PASSWORD).');
            return NextResponse.json(
                { error: 'Le service de messagerie est temporairement indisponible.' },
                { status: 503 }
            );
        }

        const transporter = nodemailer.createTransport({
            host: 'smtp.gmail.com',
            port: 465,
            secure: true,
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASSWORD,
            },
        });

        const details: Array<{ label: string; value: string }> = [
            { label: 'Nom', value: cleanName },
            { label: 'Email', value: cleanEmail },
        ];
        if (cleanCompany) details.push({ label: 'Entreprise / Organisation', value: cleanCompany });
        if (cleanPhone) details.push({ label: 'Téléphone', value: cleanPhone });
        if (cleanVideoType) details.push({ label: 'Type de projet', value: cleanVideoType });
        if (cleanDesiredDate) details.push({ label: 'Date souhaitée', value: cleanDesiredDate });
        if (cleanLocation) details.push({ label: 'Lieu', value: cleanLocation });
        if (cleanAttendees) details.push({ label: 'Nombre de participants', value: cleanAttendees });
        if (cleanNetworks) details.push({ label: 'Réseaux visés', value: cleanNetworks });
        if (cleanFrequency) details.push({ label: 'Fréquence', value: cleanFrequency });
        if (cleanBudget) details.push({ label: 'Budget approximatif', value: cleanBudget });
        if (cleanSource) details.push({ label: 'Source', value: cleanSource });

        const textDetails = details.map((d) => `${d.label}: ${d.value}`).join('\n');
        const htmlDetails = details
            .map((d) => `<p><strong>${escapeHtml(d.label)}:</strong> ${escapeHtml(d.value)}</p>`)
            .join('\n');

        const subjectPrefix = cleanSource
            ? `Nouvelle demande (${cleanSource})`
            : 'Nouveau message';

        const mailOptions = {
            from: process.env.SMTP_USER,
            to: process.env.CONTACT_EMAIL_TO || process.env.SMTP_USER,
            replyTo: cleanEmail,
            subject: `${subjectPrefix} de ${cleanName} (Vision Plug)`,
            text: `${textDetails}\n\nMessage:\n${cleanMessage}`,
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <h2 style="color: #333;">${escapeHtml(subjectPrefix)} — Vision Plug</h2>
                    ${htmlDetails}
                    <hr />
                    <h3>Message:</h3>
                    <p style="white-space: pre-wrap;">${escapeHtml(cleanMessage)}</p>
                </div>
            `,
        };

        await transporter.sendMail(mailOptions);

        return NextResponse.json(
            { message: 'Email envoyé avec succès.' },
            { status: 200 }
        );
    } catch (error) {
        console.error('Erreur lors de l\'envoi de l\'email:', error);
        return NextResponse.json(
            { error: 'Erreur serveur lors de l\'envoi de l\'email.' },
            { status: 500 }
        );
    }
}
