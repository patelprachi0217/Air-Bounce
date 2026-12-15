// Content of the 3 footer pages (same as theairbounce.com).
export type LegalSection = {
    heading: string
    paragraphs?: string[]
    list?: string[]
}

export type LegalPageData = {
    title: string
    subtitle: string
    color: 'sky' | 'sun' | 'coral' | 'mint'
    intro?: string
    sections: LegalSection[]
}

const email = 'airbounce01@gmail.com'

export const cancellationRefund: LegalPageData = {
    title: 'Cancellation & Refund Policy',
    subtitle: 'Please read this before booking your tickets.',
    color: 'coral',
    sections: [
        {
            heading: '1. No Cancellation or Refund',
            paragraphs: ['Once tickets are booked, they are non-cancellable and non-refundable.'],
        },
        {
            heading: '2. Postponement or Cancellation by Air Bounce',
            paragraphs: [
                'If Air Bounce postpones, reschedules or cancels an event due to unforeseen reasons such as technical issues, weather conditions or safety concerns, you will be offered either a rescheduled ticket or a full refund.',
            ],
        },
        {
            heading: '3. Refund Timeline',
            paragraphs: ['Any refund will be processed to the original payment method within a reasonable timeframe.'],
        },
        {
            heading: '4. Final Decision',
            paragraphs: ['Decisions made by Air Bounce regarding cancellations, rescheduling or refunds are final and binding.'],
        },
    ],
}

export const privacyPolicy: LegalPageData = {
    title: 'Privacy Policy',
    subtitle: 'How we look after your information.',
    color: 'sky',
    intro:
        'This policy explains how Air Bounce handles the information you give us through our website or when you buy tickets.',
    sections: [
        {
            heading: 'Information we collect',
            paragraphs: ['We may collect the following information:'],
            list: [
                'Name',
                'Contact information, including email address',
                'Demographic information such as postcode, preferences and interests, if you choose to share it',
                'Other information relevant to customer surveys and/or offers',
            ],
        },
        {
            heading: 'What we do with it',
            paragraphs: ['We use this information to:'],
            list: [
                'Keep internal records',
                'Improve our products and services',
                'Send promotional emails about new products, special offers or other information we think you may find interesting',
                'Contact you for market research purposes',
                'Customise the website to suit your interests',
            ],
        },
        {
            heading: 'Cookies',
            paragraphs: [
                'We use traffic log cookies to identify which pages are being used. This helps us analyse page traffic for statistical purposes only.',
                'You can choose to decline cookies through your browser settings. Please note this may limit some features of the website.',
            ],
        },
        {
            heading: 'Controlling your personal information',
            paragraphs: [
                `You can opt out of direct marketing messages by ticking the option on the forms, or by emailing us at ${email}.`,
                'We will not sell, distribute or lease your personal information to third parties unless we have your permission or are required by law to do so.',
            ],
        },
        {
            heading: 'Correcting your information',
            paragraphs: [
                'If you believe any information we hold about you is incorrect or incomplete, please contact us using the address, email or phone number listed on our website. We will promptly correct any information found to be incorrect.',
            ],
        },
        {
            heading: 'Changes to this policy',
            paragraphs: [
                'We may update this policy from time to time. Please check this page periodically to stay informed of any changes.',
            ],
        },
    ],
}

export const termsConditions: LegalPageData = {
    title: 'Terms & Conditions',
    subtitle: 'The small print for using our website and venue.',
    color: 'mint',
    intro:
        'In these terms, "we", "us" and "our" mean Air Bounce, and "you" means any visitor to the website or buyer of tickets.',
    sections: [
        {
            heading: 'Use of this website',
            paragraphs: [
                'The content of the pages on this website may change without notice.',
                'Information on this website is provided without any warranty, and we are not liable for any errors or inaccuracies.',
                'Your use of this website and any information on it is entirely at your own risk.',
            ],
        },
        {
            heading: 'Intellectual property',
            paragraphs: [
                'The design, layout and graphics of this website are owned by or licensed to Air Bounce. Reproduction is prohibited except as permitted by these terms. Unauthorised use of this website may give rise to a claim for damages.',
            ],
        },
        {
            heading: 'Links to this website',
            paragraphs: ['You may not link to this website from another website or document without our prior written consent.'],
        },
        {
            heading: 'Governing law',
            paragraphs: ['Any dispute arising from your use of this website is subject to the laws of India.'],
        },
        {
            heading: 'Payments',
            paragraphs: [
                'We are not liable for any loss you may suffer because a transaction is declined, including declines related to card limits.',
            ],
        },
        {
            heading: 'Cancellation & Refund Policy',
            list: [
                'Tickets are non-cancellable and non-refundable once booked.',
                'If Air Bounce postpones or cancels an event, you will be offered a rescheduled ticket or a full refund.',
                'Refunds are processed to the original payment method within a reasonable timeframe.',
                'Decisions by Air Bounce on cancellations, rescheduling or refunds are final.',
            ],
        },
    ],
}
