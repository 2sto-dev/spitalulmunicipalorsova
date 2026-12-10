# 🏥 PLAN DE DEZVOLTARE ȘI REDESIGN: SPITALUL MUNICIPAL ORȘOVA
> **Portal Web Modern, Accesibil și Optimizat SEO pentru Sănătate Publică**  
> **Sursă date curente:** [spitalulmunicipalorsova.ro](https://spitalulmunicipalorsova.ro/)  
> **Stack Tehnologic:** Next.js 15 (App Router, Tailwind CSS, Font Lora descărcat local, Lucide Icons) + Django 5 (Django REST Framework, Admin CMS)  
> **Focus Principal:** Performanță de nivel 100 Lighthouse, SEO local și medical avansat (Schema.org), Accesibilitate WCAG 2.1 AA (Legea 448/2006), Transparență Decizională și Management Integrat al Documentelor.

---

## 📑 CUPRINS
1. [Viziune & Obiective Strategice](#1-viziune--obiective-strategice)
2. [Audit & Analiza Platformei Existente](#2-audit--analiza-platformei-existente)
3. [Arhitectura Sistemului & Stack Tehnologic](#3-arhitectura-sistemului--stack-tehnologic)
4. [Design System, Tipografie (Lora) & Iconografie](#4-design-system-tipografie-lora--iconografie)
5. [Generare Imagini AI & Direcție Vizuală](#5-generare-imagini-ai--direcție-vizuală)
6. [Arhitectura Informațională & Harta Site-ului](#6-arhitectura-informațională--harta-site-ului)
7. [Strategie SEO & Schema.org Medical](#7-strategie-seo--schemaorg-medical)
8. [Modulul de Accesibilitate Instituțională (WCAG 2.1 AA)](#8-modulul-de-accesibilitate-instituțională-wcag-21-aa)
9. [Dezvoltare Backend Django & Modele de Date](#9-dezvoltare-backend-django--modele-de-date)
10. [Pipeline de Extragere & Migrare a Datelor (Scraper)](#10-pipeline-de-extragere--migrare-a-datelor-scraper)
11. [Faze de Implementare & Roadmap Detaliat](#11-faze-de-implementare--roadmap-detaliat)

---

## 1. Viziune & Obiective Strategice

Spitalul Municipal Orșova deservește un bazin de peste 40.000 de locuitori din județele Mehedinți și Caraș-Severin (inclusiv zona Clisurii Dunării și orașul Băile Herculane). Actualul site bazat pe WordPress (tema Bridge) este greoi, are timpi mari de încărcare, sute de documente PDF neindexate optim și nu oferă o experiență modernă pacienților aflați în căutare de urgențe, medici sau servicii.

### Obiective Cheie:
* **Performanță & Viteză Instantanee:** Arhitectură Next.js cu Server-Side Rendering (SSR) și Incremental Static Regeneration (ISR), obținând scor **100/100 Core Web Vitals**.
* **SEO Medical & Local Superior:** Structurarea completă a datelor prin Schema.org (`Hospital`, `MedicalOrganization`, `Physician`, `EmergencyService`) pentru dominarea căutărilor locale pe Google ("spital orsova", "urgente orsova", "medici orsova", "analize mehedinti").
* **Transparență și Acces la Documente:** Preluarea și organizarea celor peste 950 de fișiere PDF existente (declarații de avere/interese, gărzi lunare, meniuri săptămânale, consum medicamente, concursuri) într-un modul cu căutare instantanee și filtre dinamice pe ani și categorii.
* **Orientare către Pacient:** Butoane de acces rapid la CPU (Compartiment Primiri Urgențe), orare de consultații, programări online (ICMED), drepturile pacientului și sesizări online.
* **Autonomie pentru Administrație:** Panou Django Admin intuitiv și securizat, prin care personalul spitalului poate publica anunțuri de concurs, grafice de gărzi și documente fără cunoștințe tehnice.

---

## 2. Audit & Analiza Platformei Existente

În urma scanării complete a domeniului `spitalulmunicipalorsova.ro`, au fost identificate:

| Element Analizat | Stare Curentă (WordPress) | Soluție în Noul Portal (Next.js + Django) |
| :--- | :--- | :--- |
| **Pagină Principală** | Slider nefuncțional (dummy images), viteză scăzută, design învechit. | Hero interactiv modern, statistici, acces rapid Urgențe/Programări, imagini generate AI. |
| **Documente & Transparență** | 138+ link-uri PDF simple listate într-o singură pagină greu de parcurs. | Tabele dinamice cu filtrare după An (2015-2026), Categorie, căutare text și descărcare directă. |
| **Secții & Medici** | Text simplu neformatat pe pagina `/structuri/`. | Pagini dedicate pentru fiecare Secție, fișă medic, competențe, orar ambulatoriu și buton programare. |
| **Gărzi & Meniuri** | Pagini separate create manual pe ani (`garzi-2025`, `garzi-2026`, etc.). | Model relațional `DutyRoster` și `WeeklyMenu` cu afișare automată a lunii curente și arhivă. |
| **Anunțuri & Carieră** | Listă de postări fără status (concurs activ / finalizat), fișiere amestecate. | Secțiune dedicată de Carieră cu statusuri clare (Activ, În Desfășurare, Finalizat), calendar și rezultate. |
| **Accesibilitate** | Script de bază JS în WordPress. | Bară nativă de accesibilitate conformă WCAG 2.1 AA (contrast ridicat, scalare font, mod dislexie). |
| **Active Media** | Siglă existentă (`sigla-spital.png`), lipsă imagini calitative cu facilitățile. | Păstrare siglă oficială + generare AI fotografii fotorealiste adaptate peisajului din Orșova și secțiilor. |

---

## 3. Arhitectura Sistemului & Stack Tehnologic

```
                   +-------------------------------------------------+
                   |                    UTILIZATOR                   |
                   |       (Desktop / Tabletă / Smartphone)          |
                   +-------------------------------------------------+
                                           |
                                           v
                   +-------------------------------------------------+
                   |              FRONTEND: NEXT.JS 15               |
                   |  - App Router (React 19, TypeScript)            |
                   |  - Tailwind CSS + Lora Font (Local WOFF2)       |
                   |  - Lucide React Icons + Accessibility Toolbar   |
                   |  - SSR / SSG / ISR pentru SEO & Viteză Maximă   |
                   |  - Schema.org JSON-LD & Dynamic OpenGraph       |
                   +-------------------------------------------------+
                                           |  REST API / JSON
                                           v
                   +-------------------------------------------------+
                   |               BACKEND: DJANGO 5.x               |
                   |  - Django REST Framework (Endpoints Securizate) |
                   |  - Django Admin (Personalizat pentru Spital)    |
                   |  - Gestionare Fișiere Media & PDF-uri           |
                   |  - Bază de Date: PostgreSQL / SQLite (Dev)      |
                   +-------------------------------------------------+
```

### 3.1 Frontend: Next.js 15+
* **Arhitectură:** App Router (`app/` directory).
* **Randare Hibridă:**
  * **SSG (Static Site Generation)** cu ISR (`revalidate: 60` sau on-demand) pentru paginile instituționale, medici și secții.
  * **SSR (Server-Side Rendering)** pentru căutare și filtrare avansată în documente.
* **Componente:** Componente modulare reutilizabile (UI Kit propriu, fără dependențe greoaie).

### 3.2 Backend: Django 5.x & Django REST Framework
* **Rol:** CMS și REST API pentru gestionarea conținutului dinamic.
* **Autentificare:** Token/Session Auth pentru panoul administrativ al spitalului.
* **Securitate:** Validare riguroasă a fișierelor încărcate (doar PDF/imagini semnate), protecție CSRF, CORS configurat strict pentru frontend.

---

## 4. Design System, Tipografie (Lora) & Iconografie

### 4.1 Paletă Cromatică Medicală
O identitate vizuală care inspiră încredere, igienă, profesionalism și promptitudine:
* **Primary (Deep Medical Navy):** `#0B2545` – autoritate instituțională, contrast puternic.
* **Accent (Teal Sănătate):** `#139A8C` – calm, vindecare, echilibru.
* **Emergency (Roșu Salvare/CPU):** `#DC2626` – utilizat exclusiv pentru Urgențe, Cod Roșu, apel rapid 112.
* **Background Neutru:** `#F8FAFC` (Slate 50) și `#FFFFFF`.
* **Carduri & Borduri:** `#E2E8F0` (Slate 200) cu umbre fine (`shadow-sm`).
* **Text Principal:** `#1E293B` (Slate 800) – lizibilitate optimă.

### 4.2 Tipografie: Font Lora Descărcat Local
Conform cerințelor, fontul **Lora** (un serif contemporan, elegant și distins) este utilizat pentru titluri și elemente editoriale. Pentru a garanta **100% performanță, zero cereri externe către Google și conformitate GDPR**, fontul este descărcat local în format `.woff2` în `frontend/public/fonts/` sau încărcat cu `next/font/local`:

```typescript
// frontend/src/app/fonts.ts
import localFont from 'next/font/local';

export const lora = localFont({
  src: [
    {
      path: '../../public/fonts/Lora-Regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../../public/fonts/Lora-Medium.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../../public/fonts/Lora-SemiBold.woff2',
      weight: '600',
      style: 'normal',
    },
    {
      path: '../../public/fonts/Lora-Bold.woff2',
      weight: '700',
      style: 'normal',
    },
    {
      path: '../../public/fonts/Lora-Italic.woff2',
      weight: '400',
      style: 'italic',
    },
  ],
  variable: '--font-lora',
  display: 'swap',
});
```

*Font secundar sans-serif pentru text dens, cifre și tabele:* **Inter** sau sistem (`system-ui, -apple-system, sans-serif`) pentru lizibilitate maximă în tabelele medicale și orare.

### 4.3 Iconografie: Lucide React
Set unitar de pictograme SVG ușoare și clare:
* `PhoneCall`, `Siren`, `Clock`, `MapPin` (Urgențe și Contact).
* `Stethoscope`, `Activity`, `HeartPulse`, `Eye`, `Baby`, `Bone` (Secții medicale).
* `FileText`, `Download`, `Search`, `Filter` (Documente și PDF-uri).
* `Calendar`, `UserCheck`, `ShieldCheck` (Programări și Acreditări).
* `Eye`, `ZoomIn`, `ZoomOut`, `Sun`, `Moon` (Accesibilitate).

---

## 5. Generare Imagini AI & Direcție Vizuală

Pentru a înlocui imaginile lipsă sau la rezoluție mică de pe vechiul site, vom genera un pachet de imagini fotorealiste profesionale cu ajutorul AI-ului (folosind tool-ul `image-generator` integrat).

### Setul de Imagini Planificat:
1. **Hero Banner Principal (Exterior & Clisură):**
   * *Descriere:* Spital municipal modern cu arhitectură curată, luminat de soare, amplasat într-un peisaj pitoresc de pe malul Dunării la Orșova (golf montan, apă calmă, munți împăduriți în fundal, ambulanță modernă în față).
2. **Compartiment Primiri Urgențe (CPU):**
   * *Descriere:* Zonă de triaj modernă, echipamente de monitorizare clare, ambient curat, medici și asistenți pregătiți.
3. **Ambulatoriu Integrat & Cabinete Consultații:**
   * *Descriere:* Cabinet medical luminos, stetoscop, birou ordonat cu vedere la natură, atmosferă caldă și prietenoasă.
4. **Pediatrie:**
   * *Descriere:* Cabinet pediatric cald, culori blânde pastelate, jucării educative pe un colț de masă, decor primitor pentru copii.
5. **Chirurgie & Bloc Operator:**
   * *Descriere:* Sală modernă de operație echipată cu lămpi scialitice chirurgicale, sterilă, echipamente moderne de laparoscopie.
6. **Laborator de Analize Medicale & Imagistică:**
   * *Descriere:* Analizoare biochimice automate, microscop, tehnician de laborator concentrat la aparatură medicală de înaltă precizie.
7. **Echipă Medicală:**
   * *Descriere:* Grup de cadre medicale zâmbitoare și demne (doctori și asistente în halate impecabile) într-un hol modern de spital.

*Toate imaginile generate vor fi optimizate automat în formate WebP/AVIF și stocate cu dimensiuni responsive.*

---

## 6. Arhitectura Informațională & Harta Site-ului

```
spitalulmunicipalorsova.ro
│
├── 🏠 / (Acasă - Hero, Acces CPU, Căutare Medic, Noutăți, Statistici, Secții rapide)
│
├── ℹ️ /despre-noi
│   ├── /istoric (Istoricul Spitalului Municipal Orșova)
│   ├── /conducere (Comitet Director, Consiliu de Administrație, Organigramă)
│   ├── /calitate (Sistemul de Management al Calității, Politica în domeniul calității)
│   └── /consiliul-etic (Componență, Sesizări, Rapoarte morale și etice)
│
├── 🩺 /sectii-si-servicii
│   ├── /ambulatoriu (Cabinete de specialitate: Cardiologie, Oftalmo, ORL, Dermato etc.)
│   ├── /spitalizare-continua (Medicină Internă, Chirurgie, Pediatrie, Obstetrică-Ginecologie, ATI)
│   ├── /compartiment-primiri-urgente (CPU - Ghid urgențe, dotări, triaj)
│   ├── /laborator-analize (Gama de analize, pregătirea pacientului, recoltări)
│   ├── /radiologie-imagistica (Investigații, aparatură, program)
│   ├── /recuperare-balneologie (Proceduri, bază de tratament)
│   ├── /farmacie-circuit-inchis
│   └── /tarife (Tarife spitalicești, paraclinice, decontate CAS)
│
├── 👨‍⚕️ /medici
│   └── /[slug] (Fișă individuală medic: grad, specialitate, orar consultații, cabinet)
│
├── 🏥 /pentru-pacienti
│   ├── /conditii-internare (Acte necesare, bagaj, externare)
│   ├── /drepturile-pacientului (Ghid complet, legislație)
│   ├── /circuit-vizitatori (Program de vizită, reguli de igienă)
│   ├── /garzi (Graficul lunar al gărzilor medicale cu selector de an și lună)
│   ├── /meniuri (Meniul săptămânal servit pacienților)
│   ├── /consum-medicamente (Rapoarte lunare de consum medicamente)
│   └── /feedback (Chestionar satisfacție pacient & Formular sesizări online)
│
├── 📢 /cariera-si-concursuri
│   ├── / (Lista concursurilor de angajare active și arhiva)
│   └── /[slug] (Detaliu concurs: bibliografie, calendar, rezultate selecție dosare, borderou final)
│
├── 📄 /transparenta-si-documente
│   ├── /declaratii-avere-interese (Filtrare pe ani 2022-2026 și nume personal)
│   ├── /achizitii-publice (Anunțuri de achiziție, contracte)
│   ├── /buget-si-finante (Bugete aprobate, execuții bugetare)
│   ├── /informatii-interes-public (Legea 544/2001, rapoarte anuale de activitate)
│   └── /protectia-datelor (GDPR, Politică Cookie)
│
└── 📞 /contact
    ├── Informații contact (Bd. Porțile de Fier 34, telefoane centrale, fax, email)
    ├── Hartă interactivă & Ghid de acces (rute din Drobeta-Turnu Severin și Băile Herculane)
    └── Formular de contact direct secretariat
```

---

## 7. Strategie SEO & Schema.org Medical

Optimizarea pentru motoarele de căutare este un pilon critic al proiectului. Spitalul trebuie să fie găsit instantaneu de către cetățenii din județul Mehedinți și zonele limitrofe.

### 7.1 Date Structurate (JSON-LD Schema.org)
Fiecare pagină va include date structurate injectate automat în `<head>`:

#### Exemplu Schema.org pentru Spital (`Hospital`):
```json
{
  "@context": "https://schema.org",
  "@type": "Hospital",
  "name": "Spitalul Municipal Orșova",
  "alternateName": "Spitalul Orșova",
  "url": "https://spitalulmunicipalorsova.ro",
  "logo": "https://spitalulmunicipalorsova.ro/images/logo-spital-orsova.png",
  "image": "https://spitalulmunicipalorsova.ro/images/spital-exterior.webp",
  "telephone": "+40252361908",
  "faxNumber": "+40252360623",
  "email": "spitalulorsova@gmail.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Bulevardul Porțile de Fier, nr. 34",
    "addressLocality": "Orșova",
    "addressRegion": "Mehedinți",
    "postalCode": "225200",
    "addressCountry": "RO"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 44.7214,
    "longitude": 22.3958
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      "opens": "00:00",
      "closes": "23:59"
    }
  ],
  "emergencyService": {
    "@type": "EmergencyService",
    "name": "Compartiment Primiri Urgențe (CPU) Orșova",
    "telephone": "+40252361908",
    "availableChannel": {
      "@type": "ServiceChannel",
      "serviceUrl": "https://spitalulmunicipalorsova.ro/sectii-si-servicii/compartiment-primiri-urgente"
    }
  }
}
```

#### Schema.org pentru Medici (`Physician`):
Fiecare profil de medic va conține:
* `@type: Physician`
* `medicalSpecialty`: ex. `Cardiology`, `Surgery`, `Pediatrics`
* `worksFor`: `Spitalul Municipal Orșova`
* `availableService`: orar de consultații în ambulatoriu.

### 7.2 SEO Tehnic
* **Sitemap Dinamic (`/sitemap.xml`):** Generat automat de Next.js, împărțit pe categorii (`sitemap-pages.xml`, `sitemap-departments.xml`, `sitemap-doctors.xml`, `sitemap-announcements.xml`).
* **Canonical URLs & OpenGraph:** Meta tag-uri dedicate pe fiecare rută pentru previzualizări corecte pe WhatsApp, Facebook, LinkedIn.
* **Optimizare Imagini:** Toate imaginile servite prin componenta `next/image` cu atribute `alt` descriptive, compresie WebP/AVIF și rezervare de spațiu pentru prevenirea CLS.
* **Indexare Documente:** PDF-urile vor avea titluri și metadate descriptive în textul paginii HTML pentru a fi indexate ca rezultate de top în Google Search.

---

## 8. Modulul de Accesibilitate Instituțională (WCAG 2.1 AA)

Conform Directivei UE 2016/2102 și legislației din România privind site-urile publice, noul portal va include o bară plutitoare de accesibilitate cu funcții persistente (salvate în `localStorage`):

* 🔠 **Ajustare Dimensiune Text:** Creștere font (110%, 120%, 130%) sau micșorare fără a rupe layout-ul.
* 🌓 **Contrast Ridicat:** Mod Negru/Galben sau Alb/Negru de înalt contrast pentru persoanele cu deficiențe vizuale.
* 🌑 **Mod Monocrom (Tonuri de gri):** Filtru vizual pentru reducerea stimulării cromatice.
* 📖 **Font Lizibil pentru Dislexie:** Comutare opțională pe un font sans-serif optimizat pentru dislexie (OpenDyslexic sau font de sistem cu spațiere largă).
* 🔗 **Evidențiere Legături:** Subliniere accentuată a tuturor link-urilor clickable.
* ⌨️ **Navigare din Tastatură:** Skip link către conținutul principal (`Sari la conținut`), indicator de `focus-visible` clar conturat pe fiecare buton și formular.

---

## 9. Dezvoltare Backend Django & Modele de Date

Backend-ul Django va funcționa ca nucleu de gestiune al conținutului și sursă unică de date pentru frontend-ul Next.js.

### Structura Aplicațiilor Django (`apps/`):
```
backend/
├── manage.py
├── config/             # Setări Django, urls, wsgi/asgi
├── apps/
│   ├── departments/    # Secții medicale, compartimente, ambulatoriu
│   ├── doctors/        # Medici, specialități, orare consultații
│   ├── documents/      # Declarații avere, gărzi, meniuri, consum medicamente
│   ├── careers/        # Anunțuri concursuri, fișiere rezultate
│   ├── patient_guide/  # Ghid pacient, tarife, drepturi
│   └── feedback/       # Sesizări pacienți, chestionar satisfacție
└── media/              # Fișiere încărcate (PDF-uri, imagini)
```

### Exemple de Modele Cheie (Django ORM):

```python
# apps/doctors/models.py
from django.db import models

class Department(models.Model):
    name = models.CharField(max_length=200, verbose_name="Nume Secție/Cabinet")
    slug = models.SlugField(unique=True)
    is_ambulatory = models.BooleanField(default=False, verbose_name="Este cabinet în Ambulatoriu?")
    location = models.CharField(max_length=100, verbose_name="Locație (ex: Etaj 2)")
    phone_extension = models.CharField(max_length=50, blank=True, verbose_name="Interior/Telefon")
    description = models.TextField(verbose_name="Descriere secție și servicii")
    image = models.ImageField(upload_to="departments/", blank=True, null=True)

    def __str__(self):
        return self.name

class Doctor(models.Model):
    name = models.CharField(max_length=150, verbose_name="Nume și Prenume")
    slug = models.SlugField(unique=True)
    title = models.CharField(max_length=100, verbose_name="Titlu (ex: Medic Primar)")
    department = models.ForeignKey(Department, on_delete=models.CASCADE, related_name="doctors")
    specialty = models.CharField(max_length=200, verbose_name="Specialitate")
    schedule = models.TextField(verbose_name="Program Consultații (ex: Luni-Vineri 08:00 - 14:00)")
    bio = models.TextField(blank=True, verbose_name="Biografie/Competențe")
    photo = models.ImageField(upload_to="doctors/", blank=True, null=True)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order', 'name']
```

```python
# apps/documents/models.py
from django.db import models

class DocumentCategory(models.TextChoices):
    AVERE_INTERESE = 'avere', 'Declarații de Avere și Interese'
    GARZI = 'garzi', 'Grafic Gărzi Medici'
    MENIURI = 'meniuri', 'Meniuri Săptămânale'
    MEDICAMENTE = 'medicamente', 'Consum Medicamente'
    ACHIZITII = 'achizitii', 'Achiziții Publice'
    RAPOARTE = 'rapoarte', 'Rapoarte de Activitate & Buget'
    LEGISLATIE = 'legislatie', 'Legislație & ROF'

class OfficialDocument(models.Model):
    title = models.CharField(max_length=300, verbose_name="Titlu Document")
    category = models.CharField(max_length=50, choices=DocumentCategory.choices)
    year = models.PositiveIntegerField(verbose_name="Anul (ex: 2026)")
    month = models.PositiveSmallIntegerField(blank=True, null=True, verbose_name="Luna (1-12, opțional)")
    file = models.FileField(upload_to="documents/%Y/", verbose_name="Fișier PDF")
    uploaded_at = models.DateTimeField(auto_now_add=True)
    description = models.TextField(blank=True)

    class Meta:
        ordering = ['-year', '-month', '-uploaded_at']
```

---

## 10. Pipeline de Extragere & Migrare a Datelor (Scraper)

Pentru a asigura preluarea tuturor informațiilor de pe `spitalulmunicipalorsova.ro`:

### 10.1 Script Automat de Crawling (`scripts/migrate_legacy.py`)
Un script Python care va:
1. Interoga WordPress REST API (`/wp-json/wp/v2/pages`, `/posts`, `/media`) pentru obținerea tuturor celor 956 de fișiere media și 137 de pagini.
2. Descărca și organiza local toate fișierele PDF în categorii curate:
   * `/downloads/declaratii_avere/`
   * `/downloads/garzi/`
   * `/downloads/meniuri/`
   * `/downloads/concursuri/`
   * `/downloads/servicii/`
3. Extrage datele structurate despre medici și cabinete din pagina `/structuri/` și converti într-un format JSON `doctors_and_departments.json`.
4. Importa automat în baza de date Django prin comanda `python manage.py import_legacy_data`.

---

## 11. Faze de Implementare & Roadmap Detaliat

```
  FAZA 1                 FAZA 2                 FAZA 3                 FAZA 4                 FAZA 5
+-------------------+  +-------------------+  +-------------------+  +-------------------+  +-------------------+
| Scaffolding &     |  | Extragere Date    |  | Backend Django    |  | Frontend Next.js  |  | Generare Imagini  |
| Configurare Setup |->| Scraper & Arhivă  |->| Modele & API      |->| UI Kit, Lora Font |->| AI, SEO, Audit    |
| (Next.js, Django) |  | 950+ Documente    |  | Admin Panel       |  | & Componente      |  | & Lansare         |
+-------------------+  +-------------------+  +-------------------+  +-------------------+  +-------------------+
```

### 🔹 Faza 1: Arhitectură & Structurare Inițială
* Crearea structurii workspace-ului:
  * `frontend/` (Next.js 15, TypeScript, Tailwind CSS, Lucide React).
  * `backend/` (Django, Django REST Framework, configurare CORS, stocare media).
* Descărcarea fișierelor WOFF2 ale fontului **Lora** în `frontend/public/fonts/` și configurarea `@next/font/local`.
* Configurarea variabilelor de mediu (`.env.local` și `.env`).

### 🔹 Faza 2: Extragere & Descărcare Conținut de pe Site-ul Vechi
* Rularea scriptului de descărcare a fișierelor PDF și a textelor structurate de pe `spitalulmunicipalorsova.ro`.
* Preluarea siglei oficiale a spitalului (`sigla-spital.png`) și optimizarea ei în format SVG / WebP de înaltă rezoluție.
* Structurarea bazei de date inițiale (Seed fixtures).

### 🔹 Faza 3: Dezvoltare Backend Django & REST Endpoints
* Implementarea modelelor pentru `Department`, `Doctor`, `OfficialDocument`, `CareerPost`, `WeeklyMenu`, `DutyRoster`.
* Crearea viewset-urilor DRF cu suport pentru căutare, paginare și filtrare (`django-filter`).
* Personalizarea interfeței administrative Django (titluri în limba română, filtre rapide pe ani și categorii).

### 🔹 Faza 4: Generare Imagini AI & Pachet Grafic
* Generarea imaginilor fotorealiste cu AI pentru secțiile spitalului, clădirea exterioară și cabinete.
* Crearea banner-ului de alertă CPU / Urgențe și a iconurilor vizuale personalizate.

### 🔹 Faza 5: Dezvoltare Frontend Next.js
* Construirea componentelor de bază:
  * `Header` cu contact rapid, buton Urgențe 112 / CPU și comutator de accesibilitate.
  * `AccessibilityToolbar` (scalare text, contrast ridicat, mod dislexie).
  * `HeroSection` cu căutare medic/secție și apel rapid la acțiune.
  * `DoctorCard` și `DepartmentCard` cu informații clare despre orar.
  * `DocumentSearchTable` – tabel ultra-rapid cu căutare live și descărcare directă a PDF-urilor.
  * `CareerSection` – afișarea posturilor scoase la concurs și a etapelor de selecție.
  * `Footer` cuprinzător cu date legale, acreditări ANMCS, link-uri utile (MS, CNAS, DSP Mehedinți).

### 🔹 Faza 6: Optimizare SEO, Schema Markup & Audit
* Implementarea JSON-LD Schema.org pentru `Hospital`, `Physician`, `BreadcrumbList`.
* Configurarea generării automate a `sitemap.xml` și `robots.txt`.
* Audit Google Lighthouse (Performance, Accessibility, Best Practices, SEO) pentru atingerea scorului maxim.

### 🔹 Faza 7: Testare & Livrare
* Testare cross-browser și responsivitate pe ecrane mobile, tablete și desktop.
* Instrucțiuni de rulare și ghid administrativ pentru adăugarea viitoare de documente și gărzi.

---

> [!NOTE]
> Acest plan este conceput pentru a transforma portalul Spitalului Municipal Orșova într-un reper digital de excelență sanitară în regiune, garantând pacienților acces imediat la informații vitale, iar conducerii spitalului o platformă stabilă, modernă și ușor de administrat.
