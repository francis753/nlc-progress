// NextLevelCredit client app settings.
window.NLC_APP = {
  // Paste the Google "web app" URL between the quotes (it ends in /exec).
  url: 'https://script.google.com/macros/s/AKfycbyQ8R7ewZPP0YsNmEV0XdtVeI3sDpDbeNDUDjQ2jj_mG7J3EIi2v1DjPyCo_rsPsy4c/exec',
  // Contact shown at the bottom of the app (leave '' to hide one).
  // lang: which language(s) each person handles: 'en', 'es' or ['en', 'es']
  contacts: [
    { name: 'Sylvia', phone: '(480) 828-4993', email: 'sylvia.rios0916@gmail.com', lang: 'en' },
    { name: 'Francis', phone: '(602) 492-5146', email: 'francis@nextlevelcredit.net', lang: ['en', 'es'] }
  ],
  // "Keep in mind": shown to every client (the platform can add extra lines for each client).
  keepInMind: [
    { en: 'Keep your MyScoreIQ account active on the MAX plan.',
      es: 'Mantén tu cuenta de MyScoreIQ al día con el plan MAX.' },
    { en: 'After you receive an update by email, pay the maintenance invoice as soon as possible to avoid delays in the process.',
      es: 'Después de recibir un update por correo, paga el invoice de mantenimiento lo antes posible para evitar demoras en el proceso.' },
    { en: 'Never download the new credit reports that appear in MyScoreIQ. Let the NextLevelCredit team do it at the right time.',
      es: 'No descargues bajo ninguna circunstancia los reportes de crédito nuevos que aparezcan en MyScoreIQ. Deja que el equipo de NextLevelCredit lo haga en el momento indicado.' },
    { en: 'Keep each credit card’s balance under 30% of its limit. Using more can undo the work we are doing; keeping it low helps your scores go up faster.',
      es: 'Mantén el saldo de cada tarjeta por debajo del 30% de su límite. Usar más puede afectar el trabajo que estamos haciendo; mantenerlo bajo ayuda a que tus scores suban más rápido.' }
  ]
};
