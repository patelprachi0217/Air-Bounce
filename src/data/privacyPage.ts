import type { LegalPageData } from '../components/legal/LegalContent'

const email = 'airbounce01@gmail.com'

export const privacyPolicy: LegalPageData = {
    title: 'Privacy Policy',
    subtitle: 'How we look after your information.',
    color: 'sky',
    intro: [
        'This privacy policy sets out how Air Bounce uses and protects any information that you give Air Bounce when you visit their website and/or agree to purchase from them.',
        'Air Bounce is committed to ensuring that your privacy is protected. Should we ask you to provide certain information by which you can be identified when using this website, and then you can be assured that it will only be used in accordance with this privacy statement.',
        'Air Bounce may change this policy from time to time by updating this page. You should check this page from time to time to ensure that you adhere to these changes.',
    ],
    sections: [
        {
            heading: 'Information we collect',
            paragraphs: ['We may collect the following information:'],
            list: [
                'Name',
                'Contact information, including email address',
                'Demographic information such as postcode, preferences, and interests (if required)',
                'Other information relevant to customer surveys and/or offers',
            ],
        },
        {
            heading: 'What we do with it',
            paragraphs: ['We use this information to:'],
            list: [
                'Internal record keeping.',
                'We may use the information to improve our products and services.',
                'We may periodically send promotional emails about new products, special offers or other information which we think you may find interesting using the email address which you have provided.',
                'From time to time, we may also use your information to contact you for market research purposes. We may contact you by email, phone, fax or mail. We may use the information to customise the website according to your interests.',
                'We are committed to ensuring that your information is secure. In order to prevent unauthorised access or disclosure we have put in suitable measures.',
            ],
        },
        {
            heading: 'Cookies',
            paragraphs: [
                'A cookie is a small file which asks permission to be placed on your computer’s hard drive. Once you agree, the file is added and the cookie helps analyze web traffic or lets you know when you visit a particular site. Cookies allow web applications to respond to you as an individual. The web application can tailor its operations to your needs, likes and dislikes by gathering and remembering information about your preferences.',
                'We use traffic log cookies to identify which pages are being used. This helps us analyze data about webpage traffic and improve our website in order to tailor it to customer needs. We only use this information for statistical analysis purposes and then the data is removed from the system.',
                'Overall, cookies help us provide you with a better website, by enabling us to monitor which pages you find useful and which you do not. A cookie in no way gives us access to your computer or any information about you, other than the data you choose to share with us.',
                'You can choose to accept or decline cookies. Most web browsers automatically accept cookies, but you can usually modify your browser setting to decline cookies if you prefer. This may prevent you from taking full advantage of the website.',
            ],
        },
        {
            heading: 'Controlling your personal information',
            paragraphs: [
                'whenever you are asked to fill in a form on the website, look for the box that you can click to indicate that you do not want the information to be used by anybody for direct marketing purposes',
                `if you have previously agreed to us using your personal information for direct marketing purposes, you may change your mind at any time by writing to or emailing us at ${email}.`
            ],
        },

    ],
}
