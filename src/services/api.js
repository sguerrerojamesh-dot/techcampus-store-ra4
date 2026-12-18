const FALLBACK_PRODUCTS = [
  {
    id: "notebook-ryzen-5",
    nombre: "Notebook Ryzen 5 · 16GB RAM · 512GB SSD",
    categoria: "computo",
    etiquetaCategoria: "Cómputo",
    precio: "S/ 2,199",
    uso: "Programación, ofimática avanzada y multitarea",
    portabilidad: "Media (1.6 kg)",
    imagen: "/img/laptop.jpg",
    alt: "Notebook con pantalla de 15.6 pulgadas para estudio, programación y clases virtuales",
    descripcion: "Ideal para desarrollo de software, hojas de cálculo, simulación y clases virtuales.",
  },
  {
    id: "tablet-11",
    nombre: "Tablet 11\" FHD con Stylus para Notas",
    categoria: "tablets",
    etiquetaCategoria: "Aprendizaje",
    precio: "S/ 1,149",
    uso: "Apuntes digitales, lectura y repaso",
    portabilidad: "Alta (490 g)",
    imagen: "/img/tablet.jpg",
    alt: "Tablet con lápiz digital para toma de apuntes, lectura y repaso académico",
    descripcion: "Perfecta para lectura de PDFs, anotaciones en clase, bocetos y lectura digital.",
  },
  {
    id: "kit-audio",
    nombre: "Kit Headset con Micrófono + Cámara 1080p",
    categoria: "accesorios",
    etiquetaCategoria: "Conectividad",
    precio: "S/ 289",
    uso: "Clases en línea, exposiciones y reuniones",
    portabilidad: "Alta",
    imagen: "/img/audio.jpg",
    alt: "Auriculares con micrófono y cámara web para clases en línea y exposiciones",
    descripcion: "Mejora la comunicación en exposiciones, videollamadas académicas y trabajo remoto.",
  },
  {
    id: "kit-redes",
    nombre: "Placa Programable + Sensores + Router Dual",
    categoria: "innovacion",
    etiquetaCategoria: "Innovación",
    precio: "S/ 459",
    uso: "Prácticas de laboratorio e innovación",
    portabilidad: "Alta",
    imagen: "/img/kit-redes.jpg",
    alt: "Módulo electrónico programable para prácticas de redes, electrónica e innovación",
    descripcion: "Recurso práctico para proyectos de electrónica, redes, automatización y prototipado.",
  },
];

export async function fetchProducts() {
  try {
    const response = await fetch("/data/productos.json");
    if (!response.ok) {
      throw new Error(`Error HTTP ${response.status}`);
    }
    const data = await response.json();
    return { products: data, usedFallback: false, error: null };
  } catch (err) {
    return {
      products: FALLBACK_PRODUCTS,
      usedFallback: true,
      error: "No se pudo consultar el recurso remoto; se muestran datos locales de respaldo.",
    };
  }
}