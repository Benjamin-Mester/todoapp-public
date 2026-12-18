import type { AppLanguage } from '../services/language-registry';

interface CsvLocaleDefinition {
  headers: readonly string[];
  priority: Record<'low' | 'medium' | 'high', string>;
  status: Record<'pending' | 'in_progress' | 'completed', string>;
}

// Stable CSV labels: the first seven entries preserve the v1.7.0 exports.
// New entries reflect the v1.9.0 catalogs. Keep historical labels when
// future translations change; add explicit compatibility instead of
// silently changing an established CSV format.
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
  },
  "de": {
    "headers": [
      "Aufgaben-ID",
      "Aufgabentitel",
      "Beschreibung",
      "E-Mail",
      "Priorität",
      "Zugewiesen an",
      "Auftraggeber",
      "Erstellungsdatum",
      "Fälligkeitsdatum",
      "Status"
    ],
    "priority": {
      "low": "Niedrig",
      "medium": "Mittel",
      "high": "Hoch"
    },
    "status": {
      "pending": "Offen",
      "in_progress": "In Bearbeitung",
      "completed": "Abgeschlossen"
    }
  },
  "pl": {
    "headers": [
      "ID zadania",
      "Tytuł zadania",
      "Opis",
      "E-mail",
      "Priorytet",
      "Przypisano do",
      "Zleceniodawca",
      "Data utworzenia",
      "Termin",
      "Status"
    ],
    "priority": {
      "low": "Niski",
      "medium": "Średni",
      "high": "Wysoki"
    },
    "status": {
      "pending": "Oczekujące",
      "in_progress": "W toku",
      "completed": "Zakończone"
    }
  },
  "ru": {
    "headers": [
      "ID задачи",
      "Название задачи",
      "Описание",
      "Эл. почта",
      "Приоритет",
      "Назначена",
      "Заказчик",
      "Дата создания",
      "Срок",
      "Статус"
    ],
    "priority": {
      "low": "Низкий",
      "medium": "Средний",
      "high": "Высокий"
    },
    "status": {
      "pending": "Ожидает",
      "in_progress": "В работе",
      "completed": "Завершена"
    }
  },
  "uk": {
    "headers": [
      "ID завдання",
      "Назва завдання",
      "Опис",
      "Електронна пошта",
      "Пріоритет",
      "Призначено",
      "Замовник",
      "Дата створення",
      "Термін",
      "Статус"
    ],
    "priority": {
      "low": "Низький",
      "medium": "Середній",
      "high": "Високий"
    },
    "status": {
      "pending": "Очікує",
      "in_progress": "У роботі",
      "completed": "Завершено"
    }
  },
  "sv": {
    "headers": [
      "Uppgifts-ID",
      "Uppgiftens titel",
      "Beskrivning",
      "E-post",
      "Prioritet",
      "Tilldelad till",
      "Beställare",
      "Skapad den",
      "Förfallodatum",
      "Status"
    ],
    "priority": {
      "low": "Låg",
      "medium": "Medel",
      "high": "Hög"
    },
    "status": {
      "pending": "Väntar",
      "in_progress": "Pågår",
      "completed": "Slutförd"
    }
  },
  "el": {
    "headers": [
      "ID εργασίας",
      "Τίτλος εργασίας",
      "Περιγραφή",
      "Email",
      "Προτεραιότητα",
      "Ανατέθηκε σε",
      "Αιτών",
      "Ημερομηνία δημιουργίας",
      "Προθεσμία",
      "Κατάσταση"
    ],
    "priority": {
      "low": "Χαμηλή",
      "medium": "Μεσαία",
      "high": "Υψηλή"
    },
    "status": {
      "pending": "Σε αναμονή",
      "in_progress": "Σε εξέλιξη",
      "completed": "Ολοκληρωμένη"
    }
  },
  "tr": {
    "headers": [
      "Görev kimliği",
      "Görev başlığı",
      "Açıklama",
      "E-posta",
      "Öncelik",
      "Atanan kişi",
      "Talep eden",
      "Oluşturulma tarihi",
      "Son tarih",
      "Durum"
    ],
    "priority": {
      "low": "Düşük",
      "medium": "Orta",
      "high": "Yüksek"
    },
    "status": {
      "pending": "Beklemede",
      "in_progress": "Devam ediyor",
      "completed": "Tamamlandı"
    }
  },
  "hu": {
    "headers": [
      "Feladatazonosító",
      "Feladat címe",
      "Leírás",
      "E-mail",
      "Prioritás",
      "Felelős",
      "Megrendelő",
      "Létrehozás dátuma",
      "Határidő",
      "Állapot"
    ],
    "priority": {
      "low": "Alacsony",
      "medium": "Közepes",
      "high": "Magas"
    },
    "status": {
      "pending": "Függőben",
      "in_progress": "Folyamatban",
      "completed": "Befejezve"
    }
  },
  "fi": {
    "headers": [
      "Tehtävätunnus",
      "Tehtävän otsikko",
      "Kuvaus",
      "Sähköposti",
      "Prioriteetti",
      "Vastuuhenkilö",
      "Tilaaja",
      "Luontipäivä",
      "Määräpäivä",
      "Tila"
    ],
    "priority": {
      "low": "Matala",
      "medium": "Keskitaso",
      "high": "Korkea"
    },
    "status": {
      "pending": "Odottaa",
      "in_progress": "Käynnissä",
      "completed": "Valmis"
    }
  },
  "cs": {
    "headers": [
      "ID úkolu",
      "Název úkolu",
      "Popis",
      "E-mail",
      "Priorita",
      "Přiřazeno komu",
      "Zadavatel",
      "Datum vytvoření",
      "Termín",
      "Stav"
    ],
    "priority": {
      "low": "Nízká",
      "medium": "Střední",
      "high": "Vysoká"
    },
    "status": {
      "pending": "Čeká",
      "in_progress": "Probíhá",
      "completed": "Dokončeno"
    }
  },
  "zh-CN": {
    "headers": [
      "任务 ID",
      "任务标题",
      "描述",
      "电子邮件",
      "优先级",
      "负责人",
      "任务提出人",
      "创建日期",
      "截止日期",
      "状态"
    ],
    "priority": {
      "low": "低",
      "medium": "中",
      "high": "高"
    },
    "status": {
      "pending": "待处理",
      "in_progress": "进行中",
      "completed": "已完成"
    }
  },
  "ja": {
    "headers": [
      "タスク ID",
      "タスク名",
      "説明",
      "メールアドレス",
      "優先度",
      "担当者",
      "依頼者",
      "作成日",
      "期限",
      "状態"
    ],
    "priority": {
      "low": "低",
      "medium": "中",
      "high": "高"
    },
    "status": {
      "pending": "未着手",
      "in_progress": "進行中",
      "completed": "完了"
    }
  },
  "ko": {
    "headers": [
      "작업 ID",
      "작업 제목",
      "설명",
      "이메일",
      "우선순위",
      "담당자",
      "요청자",
      "생성일",
      "마감일",
      "상태"
    ],
    "priority": {
      "low": "낮음",
      "medium": "중간",
      "high": "높음"
    },
    "status": {
      "pending": "대기 중",
      "in_progress": "진행 중",
      "completed": "완료"
    }
  },
  "hi": {
    "headers": [
      "कार्य ID",
      "कार्य का शीर्षक",
      "विवरण",
      "ईमेल",
      "प्राथमिकता",
      "जिसे सौंपा गया",
      "अनुरोधकर्ता",
      "बनाने की तारीख",
      "नियत तारीख",
      "स्थिति"
    ],
    "priority": {
      "low": "कम",
      "medium": "मध्यम",
      "high": "उच्च"
    },
    "status": {
      "pending": "लंबित",
      "in_progress": "प्रगति में",
      "completed": "पूरा"
    }
  },
  "id": {
    "headers": [
      "ID tugas",
      "Judul tugas",
      "Deskripsi",
      "Email",
      "Prioritas",
      "Ditugaskan kepada",
      "Pemohon tugas",
      "Tanggal dibuat",
      "Tenggat",
      "Status"
    ],
    "priority": {
      "low": "Rendah",
      "medium": "Sedang",
      "high": "Tinggi"
    },
    "status": {
      "pending": "Tertunda",
      "in_progress": "Dalam proses",
      "completed": "Selesai"
    }
  },
  "vi": {
    "headers": [
      "ID công việc",
      "Tiêu đề công việc",
      "Mô tả",
      "Email",
      "Mức ưu tiên",
      "Người được giao",
      "Người yêu cầu",
      "Ngày tạo",
      "Hạn chót",
      "Trạng thái"
    ],
    "priority": {
      "low": "Thấp",
      "medium": "Trung bình",
      "high": "Cao"
    },
    "status": {
      "pending": "Chờ xử lý",
      "in_progress": "Đang thực hiện",
      "completed": "Hoàn thành"
    }
  },
  "th": {
    "headers": [
      "ID งาน",
      "ชื่องาน",
      "รายละเอียด",
      "อีเมล",
      "ความสำคัญ",
      "ผู้รับมอบหมาย",
      "ผู้ร้องของาน",
      "วันที่สร้าง",
      "วันครบกำหนด",
      "สถานะ"
    ],
    "priority": {
      "low": "ต่ำ",
      "medium": "ปานกลาง",
      "high": "สูง"
    },
    "status": {
      "pending": "รอดำเนินการ",
      "in_progress": "กำลังดำเนินการ",
      "completed": "เสร็จสิ้น"
    }
  },
  "ar": {
    "headers": [
      "معرّف المهمة",
      "عنوان المهمة",
      "الوصف",
      "البريد الإلكتروني",
      "الأولوية",
      "المسند إليه",
      "مقدم الطلب",
      "تاريخ الإنشاء",
      "تاريخ الاستحقاق",
      "الحالة"
    ],
    "priority": {
      "low": "منخفضة",
      "medium": "متوسطة",
      "high": "عالية"
    },
    "status": {
      "pending": "قيد الانتظار",
      "in_progress": "قيد التنفيذ",
      "completed": "مكتملة"
    }
  },
  "he": {
    "headers": [
      "מזהה משימה",
      "כותרת המשימה",
      "תיאור",
      "דוא״ל",
      "עדיפות",
      "מוקצית ל",
      "מבקש המשימה",
      "תאריך יצירה",
      "תאריך יעד",
      "מצב"
    ],
    "priority": {
      "low": "נמוכה",
      "medium": "בינונית",
      "high": "גבוהה"
    },
    "status": {
      "pending": "ממתינה",
      "in_progress": "בביצוע",
      "completed": "הושלמה"
    }
  },
  "fa": {
    "headers": [
      "شناسهٔ کار",
      "عنوان کار",
      "توضیحات",
      "ایمیل",
      "اولویت",
      "واگذارشده به",
      "درخواست‌کننده",
      "تاریخ ایجاد",
      "مهلت",
      "وضعیت"
    ],
    "priority": {
      "low": "کم",
      "medium": "متوسط",
      "high": "زیاد"
    },
    "status": {
      "pending": "در انتظار",
      "in_progress": "در حال انجام",
      "completed": "تکمیل‌شده"
    }
  },
  "eo": {
    "headers": [
      "Taskidentigilo",
      "Taskotitolo",
      "Priskribo",
      "Retpoŝto",
      "Prioritato",
      "Asignita al",
      "Petanto",
      "Kreodato",
      "Limdato",
      "Stato"
    ],
    "priority": {
      "low": "Malalta",
      "medium": "Meza",
      "high": "Alta"
    },
    "status": {
      "pending": "Atendanta",
      "in_progress": "En progreso",
      "completed": "Finita"
    }
  },
  "la": {
    "headers": [
      "ID muneris",
      "Titulus muneris",
      "Descriptio",
      "Epistula electronica",
      "Prioritas",
      "Assignatum ad",
      "Petitor",
      "Dies creationis",
      "Dies ultimus",
      "Status"
    ],
    "priority": {
      "low": "Humilis",
      "medium": "Media",
      "high": "Alta"
    },
    "status": {
      "pending": "Exspectans",
      "in_progress": "In cursu",
      "completed": "Perfectum"
    }
  },
  "is": {
    "headers": [
      "Auðkenni verkefnis",
      "Titill verkefnis",
      "Lýsing",
      "Netfang",
      "Forgangur",
      "Úthlutað til",
      "Beiðandi",
      "Stofndagur",
      "Skiladagur",
      "Staða"
    ],
    "priority": {
      "low": "Lágur",
      "medium": "Miðlungs",
      "high": "Hár"
    },
    "status": {
      "pending": "Bíður",
      "in_progress": "Í vinnslu",
      "completed": "Lokið"
    }
  },
  "fr-CA": {
    "headers": [
      "Identifiant de la tâche",
      "Titre de la tâche",
      "Description",
      "Adresse courriel",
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
  "fr-BE": {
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
  "fr-CH": {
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
  "fr-LU": {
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
  "br": {
    "headers": [
      "Identifiant de la tâche",
      "Titl an trevell",
      "Deskrivadur",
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
  "oc": {
    "headers": [
      "Identifiant de la tâche",
      "Títol del prètzfach",
      "Descripcion",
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
  "co": {
    "headers": [
      "Identifiant de la tâche",
      "Titulu di u compitu",
      "Descrizzione",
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
  "eu": {
    "headers": [
      "Zereginaren IDa",
      "Zereginaren izenburua",
      "Deskribapena",
      "Helbide elektronikoa",
      "Lehentasuna",
      "Esleituta honi",
      "Eskatzailea",
      "Sorrera-data",
      "Mugaeguna",
      "Egoera"
    ],
    "priority": {
      "low": "Baxua",
      "medium": "Ertaina",
      "high": "Altua"
    },
    "status": {
      "pending": "Zain",
      "in_progress": "Abian",
      "completed": "Osatuta"
    }
  },
  "ca": {
    "headers": [
      "Identificador de la tasca",
      "Títol de la tasca",
      "Descripció",
      "Adreça electrònica",
      "Prioritat",
      "Assignada a",
      "Sol·licitada per",
      "Data de creació",
      "Data de venciment",
      "Estat"
    ],
    "priority": {
      "low": "Baixa",
      "medium": "Mitjana",
      "high": "Alta"
    },
    "status": {
      "pending": "Pendent",
      "in_progress": "En curs",
      "completed": "Completada"
    }
  },
  "gsw-FR": {
    "headers": [
      "Identifiant de la tâche",
      "Titel",
      "Bschriiwung",
      "E-Mail",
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
  "frp": {
    "headers": [
      "Identifiant de la tâche",
      "Titro",
      "Dèscripcion",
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
  "pcd": {
    "headers": [
      "Identifiant de la tâche",
      "Tite",
      "Descrichon",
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
  "und-x-normand": {
    "headers": [
      "Identifiant de la tâche",
      "Titre",
      "Descripchion",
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
  "und-x-gallo": {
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
  "wa": {
    "headers": [
      "Identifiant de la tâche",
      "Tite",
      "Discrijhaedje",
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
  "gcf-GP": {
    "headers": [
      "Identifiant de la tâche",
      "Tit a travay-la",
      "Dèskripsyon",
      "Adrès imèl",
      "Priyorité",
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
  "gcf-MQ": {
    "headers": [
      "Identifiant de la tâche",
      "Tit travay-la",
      "Dèskripsion",
      "Adrès imèl",
      "Priyorité",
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
  "rcf": {
    "headers": [
      "Identifiant de la tâche",
      "Tit travay-la",
      "Déskripsyon",
      "Adres imèl",
      "Priyorité",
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
  "gcr": {
    "headers": [
      "Identifiant de la tâche",
      "Tit travay-a",
      "Déskripsyon",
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
  "ty": {
    "headers": [
      "Identifiant de la tâche",
      "Tumu parau",
      "Fa’ata’ara’a",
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
  "wls": {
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
  "fud": {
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
  "dhv": {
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
  "da": {
    "headers": [
      "Opgave-id",
      "Opgavetitel",
      "Beskrivelse",
      "E-mail",
      "Prioritet",
      "Tildelt til",
      "Opgave fra",
      "Oprettelsesdato",
      "Forfaldsdato",
      "Status"
    ],
    "priority": {
      "low": "Lav",
      "medium": "Mellem",
      "high": "Høj"
    },
    "status": {
      "pending": "Afventer",
      "in_progress": "I gang",
      "completed": "Afsluttet"
    }
  },
  "nb": {
    "headers": [
      "Oppgave-ID",
      "Oppgavetittel",
      "Beskrivelse",
      "E-post",
      "Prioritet",
      "Tildelt til",
      "Oppgave fra",
      "Opprettelsesdato",
      "Forfallsdato",
      "Status"
    ],
    "priority": {
      "low": "Lav",
      "medium": "Middels",
      "high": "Høy"
    },
    "status": {
      "pending": "Venter",
      "in_progress": "Pågår",
      "completed": "Fullført"
    }
  },
  "sk": {
    "headers": [
      "ID úlohy",
      "Názov úlohy",
      "Popis",
      "E-mail",
      "Priorita",
      "Priradené komu",
      "Zadávateľ úlohy",
      "Dátum vytvorenia",
      "Termín splnenia",
      "Stav"
    ],
    "priority": {
      "low": "Nízka",
      "medium": "Stredná",
      "high": "Vysoká"
    },
    "status": {
      "pending": "Čaká",
      "in_progress": "Prebieha",
      "completed": "Dokončená"
    }
  },
  "sl": {
    "headers": [
      "ID opravila",
      "Naslov opravila",
      "Opis",
      "E-pošta",
      "Prednost",
      "Dodeljeno osebi",
      "Naročnik opravila",
      "Datum ustvarjanja",
      "Rok",
      "Stanje"
    ],
    "priority": {
      "low": "Nizka",
      "medium": "Srednja",
      "high": "Visoka"
    },
    "status": {
      "pending": "Čaka",
      "in_progress": "V teku",
      "completed": "Dokončano"
    }
  },
  "bg": {
    "headers": [
      "Идентификатор на задачата",
      "Заглавие на задачата",
      "Описание",
      "Имейл",
      "Приоритет",
      "Възложена на",
      "Възложител",
      "Дата на създаване",
      "Краен срок",
      "Състояние"
    ],
    "priority": {
      "low": "Нисък",
      "medium": "Среден",
      "high": "Висок"
    },
    "status": {
      "pending": "Изчакваща",
      "in_progress": "В процес",
      "completed": "Завършена"
    }
  },
  "hr": {
    "headers": [
      "ID zadatka",
      "Naslov zadatka",
      "Opis",
      "E-pošta",
      "Prioritet",
      "Dodijeljeno osobi",
      "Naručitelj zadatka",
      "Datum izrade",
      "Rok izvršenja",
      "Status"
    ],
    "priority": {
      "low": "Nizak",
      "medium": "Srednji",
      "high": "Visok"
    },
    "status": {
      "pending": "Na čekanju",
      "in_progress": "U tijeku",
      "completed": "Dovršeno"
    }
  },
  "sr-Cyrl": {
    "headers": [
      "ИД задатка",
      "Наслов задатка",
      "Опис",
      "Е-пошта",
      "Приоритет",
      "Додељено особи",
      "Налогодавац",
      "Датум креирања",
      "Рок извршења",
      "Статус"
    ],
    "priority": {
      "low": "Низак",
      "medium": "Средњи",
      "high": "Висок"
    },
    "status": {
      "pending": "На чекању",
      "in_progress": "У току",
      "completed": "Завршено"
    }
  },
  "et": {
    "headers": [
      "Ülesande ID",
      "Ülesande pealkiri",
      "Kirjeldus",
      "E-post",
      "Prioriteet",
      "Määratud täitjale",
      "Ülesande tellija",
      "Loomise kuupäev",
      "Tähtaeg",
      "Olek"
    ],
    "priority": {
      "low": "Madal",
      "medium": "Keskmine",
      "high": "Kõrge"
    },
    "status": {
      "pending": "Ootel",
      "in_progress": "Töös",
      "completed": "Lõpetatud"
    }
  },
  "lv": {
    "headers": [
      "Uzdevuma ID",
      "Uzdevuma nosaukums",
      "Apraksts",
      "E-pasts",
      "Prioritāte",
      "Piešķirts izpildītājam",
      "Uzdevuma pieprasītājs",
      "Izveidošanas datums",
      "Izpildes termiņš",
      "Statuss"
    ],
    "priority": {
      "low": "Zema",
      "medium": "Vidēja",
      "high": "Augsta"
    },
    "status": {
      "pending": "Gaida izpildi",
      "in_progress": "Izpildē",
      "completed": "Pabeigts"
    }
  },
  "lt": {
    "headers": [
      "Užduoties ID",
      "Užduoties pavadinimas",
      "Aprašymas",
      "El. paštas",
      "Prioritetas",
      "Priskirta vykdytojui",
      "Užduoties teikėjas",
      "Sukūrimo data",
      "Atlikimo terminas",
      "Būsena"
    ],
    "priority": {
      "low": "Žemas",
      "medium": "Vidutinis",
      "high": "Aukštas"
    },
    "status": {
      "pending": "Laukiama",
      "in_progress": "Vykdoma",
      "completed": "Užbaigta"
    }
  }
} as const satisfies Record<AppLanguage, CsvLocaleDefinition>;
