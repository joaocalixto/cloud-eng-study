// =====================================================================
//  CONFIGURAÇÃO DO SITE: muda só este ficheiro
// =====================================================================
//  1. Preenche os dados da tua banda entre as aspas " ".
//  2. Junta músicos e músicas copiando as linhas de exemplo
//     (tira as duas barras // do início da linha).
//  3. Envia o site outra vez para o S3:
//        aws s3 sync ./site-natal s3://O-TEU-BUCKET/
//  4. Recarrega a página no browser com Ctrl+F5.
// =====================================================================

const CONFIG = {
  bandName: "",   // ex.: "Os Guizos"
  tagline: "",    // ex.: "tocam o Natal"
  date: "",       // ano-mês-diaThora:minuto, ex.: "2026-12-23T21:30"
  doors: "",      // ex.: "21h00"
  venue: "",      // ex.: "Salão da Junta de Freguesia"
  entry: "",      // ex.: "Livre, traz um bem alimentar para doar"

  members: [
    // { name: "Rita",  instrument: "Voz" },
    // { name: "Tiago", instrument: "Guitarra" },
  ],

  setlist: [
    // { title: "Jingle Bells", origin: "James Lord Pierpont, 1857", length: "3:10" },
    // { title: "Noite Feliz",  origin: "Franz Gruber, 1818",        length: "4:05" },
  ],
};
