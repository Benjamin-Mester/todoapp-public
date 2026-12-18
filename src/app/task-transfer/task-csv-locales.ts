// Recognize the localized v1.7.0 CSV headers and enum labels, independent of the current UI language.
// Keep these historical export labels available when interface translations change.
export const CSV_LOCALES = {
  "en": {
    "headers": [
      "Task ID",
      "Task title",
      "Description",
      "E-Mail",
      "Priority",
      "Assigned to",
      "Task from",
      "Creation date",
      "Due date",
      "Status"
    ],
    "priority": {
      "low": "Low",
      "medium": "Medium",
      "high": "High"
    },
    "status": {
      "pending": "Pending",
      "in_progress": "In Progress",
      "completed": "Completed"
    }
  },
  "es": {
    "headers": [
      "ID de la tarea",
      "Título de la tarea",
      "Descripción",
      "Correo electrónico",
      "Prioridad",
      "Asignada a",
      "Tarea solicitada por",
      "Fecha de creación",
      "Fecha de vencimiento",
      "Estado"
    ],
    "priority": {
      "low": "Baja",
      "medium": "Media",
      "high": "Alta"
    },
    "status": {
      "pending": "Pendiente",
      "in_progress": "En curso",
      "completed": "Completada"
    }
  },
  "fr": {
    "headers": [
      "Identifiant de la tâche",
      "Titre de la tâche",
      "Description",
      "Adresse e-mail",
      "Priorité",
      "Attribuée à",
      "Tâche demandée par",
      "Date de création",
      "Date d’échéance",
      "Statut"
    ],
    "priority": {
      "low": "Faible",
      "medium": "Moyenne",
      "high": "Élevée"
    },
    "status": {
      "pending": "En attente",
      "in_progress": "En cours",
      "completed": "Terminée"
    }
  },
  "it": {
    "headers": [
      "ID attività",
      "Titolo dell’attività",
      "Descrizione",
      "Indirizzo e-mail",
      "Priorità",
      "Assegnata a",
      "Attività richiesta da",
      "Data di creazione",
      "Scadenza",
      "Stato"
    ],
    "priority": {
      "low": "Bassa",
      "medium": "Media",
      "high": "Alta"
    },
    "status": {
      "pending": "In attesa",
      "in_progress": "In corso",
      "completed": "Completata"
    }
  },
  "nl": {
    "headers": [
      "Taak-ID",
      "Taaktitel",
      "Beschrijving",
      "E-mailadres",
      "Prioriteit",
      "Toegewezen aan",
      "Taak aangevraagd door",
      "Aanmaakdatum",
      "Vervaldatum",
      "Status"
    ],
    "priority": {
      "low": "Laag",
      "medium": "Gemiddeld",
      "high": "Hoog"
    },
    "status": {
      "pending": "In afwachting",
      "in_progress": "In uitvoering",
      "completed": "Voltooid"
    }
  },
  "pt": {
    "headers": [
      "ID da tarefa",
      "Título da tarefa",
      "Descrição",
      "Endereço de e-mail",
      "Prioridade",
      "Atribuída a",
      "Tarefa solicitada por",
      "Data de criação",
      "Data limite",
      "Estado"
    ],
    "priority": {
      "low": "Baixa",
      "medium": "Média",
      "high": "Alta"
    },
    "status": {
      "pending": "Pendente",
      "in_progress": "Em curso",
      "completed": "Concluída"
    }
  },
  "ro": {
    "headers": [
      "ID-ul sarcinii",
      "Titlul sarcinii",
      "Descriere",
      "Adresă de e-mail",
      "Prioritate",
      "Atribuită către",
      "Sarcină solicitată de",
      "Data creării",
      "Data scadentă",
      "Stare"
    ],
    "priority": {
      "low": "Scăzută",
      "medium": "Medie",
      "high": "Ridicată"
    },
    "status": {
      "pending": "În așteptare",
      "in_progress": "În curs",
      "completed": "Finalizată"
    }
  }
} as const;
