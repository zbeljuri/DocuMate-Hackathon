
export const translations = {
  en: {
    // Nav
    home: 'Home',
    documents: 'Documents',
    verify: 'Verify',
    reminders: 'Reminders',
    assistant: 'Assistant',
    checklists: 'Checklists',

    // User Nav
    profile: 'Profile',
    billing: 'Billing',
    settings: 'Settings',
    language: 'Language',
    log_out: 'Log out',

    // Sidebar Help Card
    need_help: 'Need help?',
    need_help_description: 'Our AI assistant is here to help you with your questions.',
    ask_assistant: 'Ask Assistant',

    // Assistant Page
    ai_assistant_title: 'AI Assistant',
    ai_assistant_description: 'Your personal guide for all administrative questions.',
    assistant_placeholder: 'Ask about a document or process...',
    assistant_initial_message: 'Hello! I am your e-government assistant. How can I help you today? I can provide information on documents, processes, and more.',
    assistant_error_message: 'Sorry, I encountered an error. Please try again.',
    required_documents_checklist: 'Required Documents Checklist:',
    save_checklist: 'Save Checklist',
    save_checklist_title: 'Save Checklist',
    save_checklist_description: 'Enter a title for your new checklist to save it.',
    checklist_title_label: 'Checklist Title',
    checklist_title_placeholder: 'e.g., ID Card Application',
    cancel: 'Cancel',
    save: 'Save',

    // Checklists Page
    checklists_title: 'My Checklists',
    checklists_description: 'All your saved document checklists in one place.',
    no_checklists_message: 'You have no saved checklists. Ask the AI assistant to create one for you!',
    delete_checklist: 'Delete Checklist',
    completed: 'completed',
  },
  ba: {
    // Nav
    home: 'Početna',
    documents: 'Dokumenti',
    verify: 'Verifikacija',
    reminders: 'Podsjetnici',
    assistant: 'Asistent',
    checklists: 'Checkliste',

    // User Nav
    profile: 'Profil',
    billing: 'Naplata',
    settings: 'Postavke',
    language: 'Jezik',
    log_out: 'Odjava',

    // Sidebar Help Card
    need_help: 'Trebate pomoć?',
    need_help_description: 'Naš AI asistent je tu da vam pomogne s vašim pitanjima.',
    ask_assistant: 'Pitajte Asistenta',
      
    // Assistant Page
    ai_assistant_title: 'AI Asistent',
    ai_assistant_description: 'Vaš lični vodič za sva administrativna pitanja.',
    assistant_placeholder: 'Pitajte o dokumentu ili procesu...',
    assistant_initial_message: 'Zdravo! Ja sam vaš e-uprava asistent. Kako vam mogu pomoći danas? Mogu pružiti informacije o dokumentima, procesima i još mnogo toga.',
    assistant_error_message: 'Izvinite, došlo je do greške. Molimo pokušajte ponovo.',
    required_documents_checklist: 'Spisak potrebnih dokumenata:',
    save_checklist: 'Sačuvaj Check-listu',
    save_checklist_title: 'Sačuvaj Check-listu',
    save_checklist_description: 'Unesite naslov za vašu novu check-listu da biste je sačuvali.',
    checklist_title_label: 'Naslov Check-liste',
    checklist_title_placeholder: 'npr. Aplikacija za ličnu kartu',
    cancel: 'Otkaži',
    save: 'Sačuvaj',


    // Checklists Page
    checklists_title: 'Moje Check-liste',
    checklists_description: 'Sve vaše sačuvane check-liste na jednom mjestu.',
    no_checklists_message: 'Nemate sačuvanih check-lista. Pitajte AI asistenta da vam napravi jednu!',
    delete_checklist: 'Obriši Check-listu',
    completed: 'završeno',
  },
};

export type TranslationKey = keyof (typeof translations)['en'];
