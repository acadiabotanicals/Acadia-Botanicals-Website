export type Locale = 'en' | 'es';

export const translations: Record<Locale, Record<string, string>> = {
  en: {
    // Nav
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.issues': 'Issues',
    'nav.getInvolved': 'Get Involved',
    'nav.donate': 'Donate',
    'nav.events': 'Events',
    'nav.news': 'News',
    'nav.language': 'Espanol',

    // Hero
    'hero.slogan': 'They Have the Money. We Have the People.',
    'hero.subtitle': 'A grassroots campaign for New York\'s 25th Congressional District. Funded by working people, not corporate PACs.',
    'hero.donate': 'Chip in $27',
    'hero.join': 'Join the Movement',
    'hero.tagline': 'Not me, us.',

    // Counters
    'counter.donors': 'Grassroots Donors',
    'counter.volunteers': 'Volunteers',
    'counter.raised': 'Raised from Small Donors',
    'counter.doors': 'Doors Knocked',

    // Bio
    'bio.heading': 'Meet Your Neighbor',
    'bio.intro': 'Sebastian Megens-Sedor isn\'t a career politician. He\'s a nurse, a union member, and a lifelong resident of Rochester who\'s tired of seeing working families squeezed by a system rigged for the wealthy.',
    'bio.cta': 'Read Our Story',

    // Issues
    'issues.heading': 'What We\'re Fighting For',
    'issues.subtitle': 'Bold solutions for working families in NY-25',
    'issues.viewAll': 'See All Issues',

    // Events
    'events.heading': 'Upcoming Events',
    'events.subtitle': 'Join us on the trail',
    'events.viewAll': 'View All Events',
    'events.rsvp': 'RSVP',

    // Email signup
    'signup.heading': 'Stay in the Fight',
    'signup.subtitle': 'Get campaign updates, event invitations, and ways to take action delivered to your inbox.',
    'signup.placeholder': 'Enter your email',
    'signup.button': 'Sign Up',
    'signup.privacy': 'We respect your privacy. Unsubscribe at any time.',

    // Footer
    'footer.paidFor': 'Paid for by Megens-Sedor for Congress. Not authorized by any candidate or candidate\'s committee.',
    'footer.privacy': 'Privacy Policy',
    'footer.contact': 'Contact Us',
    'footer.press': 'Press Inquiries',
    'footer.volunteer': 'Volunteer',

    // Donate
    'donate.heading': 'Fund the Movement',
    'donate.subtitle': 'This campaign is funded by working people, not corporate PACs. Every dollar you contribute powers our grassroots movement.',
    'donate.noPac': 'Not a cent from fossil fuel executives, Big Pharma, or Wall Street.',
    'donate.monthly': 'Make it monthly',
    'donate.other': 'Other',
    'donate.contribute': 'Contribute',
    'donate.joinDonors': 'grassroots donors',
    'donate.legal': 'Contributions are not tax deductible. Federal law requires us to use our best efforts to collect and report the name, mailing address, occupation, and name of employer of individuals whose contributions exceed $200 in an election cycle.',

    // Get Involved
    'involved.heading': 'Every Door We Knock, Every Call We Make',
    'involved.subtitle': 'That\'s how we win. When working people organize, we are unstoppable.',

    // About
    'about.heading': 'Our Story',
    'about.values': 'Our Values',

    // Issues page
    'issues.pageHeading': 'The Issues',
    'issues.pageSubtitle': 'When we say "Not me, us," we mean it. These aren\'t just policy positions - they\'re the demands of working people across NY-25.',

    // Events page
    'events.pageHeading': 'Events',
    'events.pageSubtitle': 'When we organize, we win. Find an event near you and join the movement.',

    // News
    'news.heading': 'Campaign News',
    'news.subtitle': 'Updates from the trail, press releases, and endorsements.',
  },

  es: {
    // Nav
    'nav.home': 'Inicio',
    'nav.about': 'Nosotros',
    'nav.issues': 'Temas',
    'nav.getInvolved': 'Participa',
    'nav.donate': 'Donar',
    'nav.events': 'Eventos',
    'nav.news': 'Noticias',
    'nav.language': 'English',

    // Hero
    'hero.slogan': 'Ellos Tienen el Dinero. Nosotros Tenemos la Gente.',
    'hero.subtitle': 'Una campana de base para el Distrito 25 del Congreso de Nueva York. Financiada por trabajadores, no por corporaciones.',
    'hero.donate': 'Dona $27',
    'hero.join': 'Unete al Movimiento',
    'hero.tagline': 'No yo, nosotros.',

    // Counters
    'counter.donors': 'Donantes de Base',
    'counter.volunteers': 'Voluntarios',
    'counter.raised': 'Recaudado de Pequenos Donantes',
    'counter.doors': 'Puertas Tocadas',

    // Bio
    'bio.heading': 'Conoce a Tu Vecino',
    'bio.intro': 'Sebastian Megens-Sedor no es un politico profesional. Es enfermero, miembro de sindicato y residente de Rochester toda su vida, cansado de ver a las familias trabajadoras aplastadas por un sistema manipulado para los ricos.',
    'bio.cta': 'Lee Nuestra Historia',

    // Issues
    'issues.heading': 'Por Lo Que Luchamos',
    'issues.subtitle': 'Soluciones audaces para las familias trabajadoras de NY-25',
    'issues.viewAll': 'Ver Todos los Temas',

    // Events
    'events.heading': 'Proximos Eventos',
    'events.subtitle': 'Unete a nosotros en el camino',
    'events.viewAll': 'Ver Todos los Eventos',
    'events.rsvp': 'Confirmar Asistencia',

    // Email signup
    'signup.heading': 'Sigue en la Lucha',
    'signup.subtitle': 'Recibe actualizaciones de la campana, invitaciones a eventos y formas de actuar en tu correo.',
    'signup.placeholder': 'Ingresa tu correo',
    'signup.button': 'Suscribirse',
    'signup.privacy': 'Respetamos tu privacidad. Cancela en cualquier momento.',

    // Footer
    'footer.paidFor': 'Pagado por Megens-Sedor para el Congreso. No autorizado por ningun candidato o comite de candidato.',
    'footer.privacy': 'Politica de Privacidad',
    'footer.contact': 'Contacto',
    'footer.press': 'Consultas de Prensa',
    'footer.volunteer': 'Voluntariado',

    // Donate
    'donate.heading': 'Financia el Movimiento',
    'donate.subtitle': 'Esta campana es financiada por trabajadores, no por corporaciones. Cada dolar que contribuyes impulsa nuestro movimiento de base.',
    'donate.noPac': 'Ni un centavo de ejecutivos de combustibles fosiles, farmaceuticas o Wall Street.',
    'donate.monthly': 'Hacerlo mensual',
    'donate.other': 'Otro',
    'donate.contribute': 'Contribuir',
    'donate.joinDonors': 'donantes de base',
    'donate.legal': 'Las contribuciones no son deducibles de impuestos. La ley federal nos obliga a recopilar y reportar el nombre, direccion, ocupacion y empleador de individuos cuyas contribuciones excedan $200 en un ciclo electoral.',

    // Get Involved
    'involved.heading': 'Cada Puerta Que Tocamos, Cada Llamada Que Hacemos',
    'involved.subtitle': 'Asi es como ganamos. Cuando la gente trabajadora se organiza, somos imparables.',

    // About
    'about.heading': 'Nuestra Historia',
    'about.values': 'Nuestros Valores',

    // Issues page
    'issues.pageHeading': 'Los Temas',
    'issues.pageSubtitle': 'Cuando decimos "No yo, nosotros," lo decimos en serio. Estas no son solo posiciones politicas - son las demandas de los trabajadores de NY-25.',

    // Events page
    'events.pageHeading': 'Eventos',
    'events.pageSubtitle': 'Cuando nos organizamos, ganamos. Encuentra un evento cerca de ti y unete al movimiento.',

    // News
    'news.heading': 'Noticias de la Campana',
    'news.subtitle': 'Actualizaciones desde el camino, comunicados de prensa y respaldos.',
  },
};

export function t(key: string, locale: Locale): string {
  return translations[locale][key] || translations['en'][key] || key;
}
