/**
 * @fileoverview Structured dataset and TypeScript definitions for genetic disorders.
 */
export type Disorder = {
  id: string
  name: string
  category: string
  symptoms: string[]
  management: string[]
  description: string
  inheritance?: string
  resources?: { label: string; url: string }[]
}

export const DISORDER_CATEGORIES = [
  "Chromosomal Disorders",
  "Blood Disorders",
  "Metabolic Disorders",
  "Neuromuscular Disorders",
  "Connective Tissue Disorders",
  "Endocrine/Other",
] as const

export const disorders: Disorder[] = [
  // Chromosomal Disorders (6)
  {
    id: "down-syndrome",
    name: "Down Syndrome (Trisomy 21)",
    category: "Chromosomal Disorders",
    symptoms: ["developmental delay", "hypotonia", "cardiac defects", "distinct facial features"],
    management: ["early intervention", "cardiology follow-up", "thyroid screening"],
    description:
      "A chromosomal condition caused by an extra copy of chromosome 21, leading to characteristic features and variable intellectual disability.",
    inheritance: "Chromosomal nondisjunction; risk increases with maternal age",
    resources: [{ label: "CDC", url: "https://www.cdc.gov/ncbddd/birthdefects/downsyndrome.html" }],
  },
  {
    id: "edwards-syndrome",
    name: "Edwards Syndrome (Trisomy 18)",
    category: "Chromosomal Disorders",
    symptoms: ["severe developmental delay", "congenital anomalies", "clenched fists", "micrognathia"],
    management: ["supportive care", "multidisciplinary team", "palliative approach in severe cases"],
    description:
      "A severe chromosomal disorder due to an extra chromosome 18, associated with multiple malformations and high infant mortality.",
  },
  {
    id: "patau-syndrome",
    name: "Patau Syndrome (Trisomy 13)",
    category: "Chromosomal Disorders",
    symptoms: ["holoprosencephaly", "cleft lip/palate", "polydactyly", "cardiac defects"],
    management: ["supportive care", "surgical interventions as appropriate", "multidisciplinary care"],
    description:
      "A chromosomal disorder caused by an extra chromosome 13, leading to multiple severe congenital anomalies.",
  },
  {
    id: "turner-syndrome",
    name: "Turner Syndrome (45,X)",
    category: "Chromosomal Disorders",
    symptoms: ["short stature", "gonadal dysgenesis", "webbed neck", "cardiac anomalies (coarctation)"],
    management: ["growth hormone", "estrogen therapy", "cardiology monitoring"],
    description:
      "A condition in females where one X chromosome is partially or completely missing, affecting growth and gonadal function.",
  },
  {
    id: "klinefelter-syndrome",
    name: "Klinefelter Syndrome (47,XXY)",
    category: "Chromosomal Disorders",
    symptoms: ["tall stature", "hypogonadism", "infertility", "learning difficulties"],
    management: ["testosterone replacement", "fertility counseling", "educational support"],
    description:
      "A chromosomal condition in males with an extra X chromosome, leading to hypogonadism and potential neurocognitive effects.",
  },
  {
    id: "cri-du-chat",
    name: "Cri-du-chat Syndrome (5p-)",
    category: "Chromosomal Disorders",
    symptoms: ["cat-like cry", "microcephaly", "developmental delay", "distinct facial features"],
    management: ["early intervention", "speech/occupational therapy", "supportive care"],
    description:
      "A deletion of the short arm of chromosome 5, characterized by a high-pitched cry and developmental delays.",
  },

  // Blood Disorders (6)
  {
    id: "sickle-cell",
    name: "Sickle Cell Disease",
    category: "Blood Disorders",
    symptoms: ["pain crises", "anemia", "infections", "fatigue"],
    management: ["hydroxyurea", "pain management", "vaccinations", "transfusion in select cases"],
    description:
      "A hemoglobinopathy causing red blood cells to sickle, leading to vaso-occlusive crises and chronic hemolysis.",
    inheritance: "Autosomal recessive",
  },
  {
    id: "thalassemia",
    name: "Thalassemia (Alpha/Beta)",
    category: "Blood Disorders",
    symptoms: ["anemia", "bone changes", "fatigue", "growth delay (severe forms)"],
    management: ["transfusions (major)", "iron chelation", "monitoring for complications"],
    description: "A group of inherited disorders of hemoglobin synthesis leading to anemia of variable severity.",
    inheritance: "Autosomal recessive",
  },
  {
    id: "hemophilia-a",
    name: "Hemophilia A",
    category: "Blood Disorders",
    symptoms: ["prolonged bleeding", "hemarthroses", "easy bruising"],
    management: ["factor VIII replacement", "prophylaxis", "injury prevention"],
    description: "A bleeding disorder due to deficiency of factor VIII, causing impaired coagulation.",
    inheritance: "X-linked recessive",
  },
  {
    id: "hemophilia-b",
    name: "Hemophilia B",
    category: "Blood Disorders",
    symptoms: ["prolonged bleeding", "hemarthroses", "easy bruising"],
    management: ["factor IX replacement", "prophylaxis", "injury prevention"],
    description:
      "A bleeding disorder due to deficiency of factor IX (Christmas disease), similar presentation to Hemophilia A.",
    inheritance: "X-linked recessive",
  },
  {
    id: "vwd",
    name: "Von Willebrand Disease",
    category: "Blood Disorders",
    symptoms: ["mucocutaneous bleeding", "heavy menses", "easy bruising"],
    management: ["desmopressin (type 1)", "vWF concentrates", "antifibrinolytics"],
    description: "The most common inherited bleeding disorder due to quantitative or qualitative vWF defects.",
    inheritance: "Variable by type",
  },
  {
    id: "hereditary-spherocytosis",
    name: "Hereditary Spherocytosis",
    category: "Blood Disorders",
    symptoms: ["hemolytic anemia", "jaundice", "splenomegaly"],
    management: ["folate", "splenectomy in severe cases", "monitor gallstones"],
    description: "A red cell membrane defect causing spherocytes and hemolysis of variable severity.",
    inheritance: "Autosomal dominant (most common)",
  },
]

// Utility helpers
export const allSymptoms = Array.from(new Set(disorders.flatMap((d) => d.symptoms))).sort()

export const allManagement = Array.from(new Set(disorders.flatMap((d) => d.management))).sort()
