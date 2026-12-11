import type { Post, RecipeSchemaPayload } from './posts';

export const CATEGORY_DISPLAY_NAMES: Record<string, string> = {
  arroz: 'Arroz',
  bebidas: 'Bebidas',
  postres: 'Postres',
  platos: 'Platos',
  salsas: 'Salsas',
  pan: 'Pan',
  top: 'Variaciones Regionales',
  condimentos: 'Condimentos',
  electrodomesticos: 'Electrodomésticos',
  'postres-sin-horno': 'Postres Sin Horno',
  'desayunos-frios': 'Desayunos Fríos',
  'snacks-crudos': 'Snacks Crudos',
  'mejores-platos': 'Mejores Platos',
  sincalorias: 'Sin Calorías',
  sanvalentin: 'San Valentín',
  refrigeradora: 'Refrigeradora',
  restaurantes: 'Restaurantes',
  'chef-reconocidos': 'Chefs Reconocidos',
  papa: 'Papa',
  sarten: 'Recetas en Sartén',
  'bebidas-refrescantes-y-smoothies': 'Bebidas Refrescantes y Smoothies',
  'rutas-lima-y-callao': 'Rutas de Lima y Callao',
  'cocina-regional-ciudades': 'Cocina Regional y Picanterías',
  'peruanos-en-el-mundo': 'Peruanos en el Mundo',
  'menus-y-presupuesto': 'Menús Semanales y Loncheras',
  'chifa-y-nikkei-casero': 'Chifa y Cocina Nikkei',
  'fuego-brasa-y-ollas': 'Caja China, Cilindro y Ollas',
  'nutricion-y-dietas-peruanas': 'Nutrición, Antianemia y Dietas',
  'cortes-pescados-e-insumos': 'Cortes, Pescados e Insumos',
  'pisco-cocteleria-y-bebidas-calientes': 'Pisco, Coctelería y Emolientes',
  'panaderia-regional-y-dulces-de-convento': 'Panes Regionales y Dulces de Antaño',
  'rescate-culinario-y-tecnicas': 'Rescate Culinario y Técnicas',
  'calendario-festivo-y-banquetes': 'Navidad, Fiestas Patrias y Banquetes',
  fuxion: 'Recetas con FuXion',
  'equipamiento-y-guias-de-compra': 'Equipamiento y Guías de Compra',
  'emprendimiento-y-negocio-gastronomico': 'Emprendimiento y Negocio Gastronómico',
  'cafe-cacao-y-chocolateria-peruana': 'Café, Cacao y Chocolatería Peruana',
  'maridaje-vinos-y-cervezas-peruanas': 'Maridaje, Vinos y Cervezas Peruanas',
  'alimentacion-infantil-blw-y-maternidad': 'Alimentación Infantil, BLW y Maternidad',
  'fermentados-encurtidos-y-despensa-artesanal': 'Fermentados, Encurtidos y Despensa',
};

export function normalizeCategoryName(slug: string, fallback?: string): string {
  if (CATEGORY_DISPLAY_NAMES[slug]) return CATEGORY_DISPLAY_NAMES[slug];
  if (!fallback) return slug;
  return fallback.charAt(0).toUpperCase() + fallback.slice(1);
}

const NON_RECIPE_CATEGORIES = new Set<string>([
  'refrigeradora',
  'electrodomesticos',
  'restaurantes',
  'chef-reconocidos',
  'mejores-platos',
  'rutas-lima-y-callao',
  'equipamiento-y-guias-de-compra',
  'emprendimiento-y-negocio-gastronomico',
  'maridaje-vinos-y-cervezas-peruanas',
  'cortes-pescados-e-insumos',
  'peruanos-en-el-mundo',
  'menus-y-presupuesto',
]);

const INFORMATIONAL_SLUG_RE =
  /^(cuanto-dura-|cuanto-tiempo-|como-guardar-|como-conservar-|que-es-|historia-de|beneficios-de|por-que-|que-hacer-si-|tabla-de-|como-recuperar-|como-limpiar-|que-no-debes-meter-|donde-comer-|ruta-de-|como-organizar-|trucos-para-sacarle-|como-elegir-)/i;

const SWEET_BAKERY_CATEGORIES = new Set<string>([
  'panaderia-regional-y-dulces-de-convento',
  'postres',
  'postres-sin-horno',
  'pan',
]);

const DRINK_CATEGORIES = new Set<string>([
  'bebidas',
  'bebidas-refrescantes-y-smoothies',
  'pisco-cocteleria-y-bebidas-calientes',
]);

const BAD_SECONDARY_IMAGE_RE =
  /procesador|licuadora|electrodomestico|refrigeradora|olla-arrocera|freidora|-creada-por-/i;

export interface CuratedPostOverride {
  seoTitle: string;
  metaDescription: string;
  title?: string;
  forceRecipe?: boolean;
  forceInformational?: boolean;
  recipeSchemaData?: RecipeSchemaPayload;
  ctaRecipe?: {
    title: string;
    href: string;
    buttonLabel: string;
  };
  faqs?: { question: string; answer: string }[];
}

export const CURATED_POST_OVERRIDES: Record<string, CuratedPostOverride> = {
  'empanadas-de-boda-de-acobamba-tarma-y-empanadas-dulces-de-maicena': {
    seoTitle: 'Empanadas de Boda Peruanas: Receta de Maicena',
    title: 'Empanadas de Boda Peruanas (Receta Tradicional de Maicena y Tarma)',
    metaDescription:
      'Prepara empanadas de boda peruanas suaves que se deshacen en la boca. Receta tradicional de Tarma y Acobamba con maicena, yemas, anís y horneado a 175 °C.',
    forceRecipe: true,
    recipeSchemaData: {
      prepTimeISO: 'PT35M',
      cookTimeISO: 'PT18M',
      totalTimeISO: 'PT53M',
      recipeYield: '24 empanadas dulces',
      calories: '145 kcal por unidad',
      ingredients: [
        '500 g de maicena (fécula de maíz)',
        '250 g de harina de trigo sin preparar',
        '280 g de manteca vegetal o mantequilla fría',
        '200 g de azúcar en polvo (impalpable)',
        '6 yemas de huevo a temperatura ambiente',
        '1 cda de anís en grano tostado',
        '1 cdta de ralladura de naranja y 1 cdta de esencia de vainilla',
        '3 cdas de agua de anís tibia y ajonjolí tostado para decorar',
      ],
      instructions: [
        {
          name: 'Cremar la manteca con el azúcar',
          text: 'Bate la manteca vegetal con el azúcar en polvo hasta obtener una crema pálida y ligera. Incorpora las 6 yemas una por una junto con la ralladura de naranja y la vainilla.',
        },
        {
          name: 'Integrar los secos sin sobretrabajar',
          text: 'Tamiza la maicena con la harina sin preparar y agrégalas en dos tandas con el anís tostado. Une con suavidad añadiendo cucharadas de agua de anís tibia hasta formar una masa lisa que no se pegue.',
        },
        {
          name: 'Formar las empanaditas tradicionales',
          text: 'Reposa la masa 20 minutos en frío. Estira a 6 mm de grosor, corta círculos de 7 cm, dobla en media luna (con o sin relleno de manjarblanco) y repulga los bordes suavemente.',
        },
        {
          name: 'Hornear a 175 °C hasta dorar apenas la base',
          text: 'Pinta la superficie con yema diluida en leche, espolvorea ajonjolí tostado y hornea a 175 °C durante 16 a 18 minutos. Deja enfriar en bandeja antes de moverlas.',
        },
      ],
    },
  },
  'como-hacer-el-aji-de-polleria-peruano-autentico-con-huacatay-aji-amarillo-leche-mostaza-y-huevo': {
    seoTitle: 'Ají de Pollería Peruano Original: Receta Cremosa',
    metaDescription:
      'Haz el auténtico ají de pollería peruano en 10 minutos: medidas exactas de ají amarillo, huacatay fresco, queso, mostaza y el truco del aceite en hilo.',
    forceRecipe: true,
    recipeSchemaData: {
      prepTimeISO: 'PT10M',
      cookTimeISO: 'PT5M',
      totalTimeISO: 'PT15M',
      recipeYield: '1.5 tazas (6 a 8 porciones)',
      calories: '115 kcal por porción',
      ingredients: [
        '6 ajíes amarillos frescos sin venas ni semillas',
        '1/2 taza de hojas frescas de huacatay (solo hojas)',
        '100 g de queso fresco serrano o 1 huevo sancochado',
        '1/4 taza de leche evaporada fría',
        '1 cda de mostaza clásica y 1 cda de vinagre blanco',
        '2 dientes de ajo soasados en sartén',
        '1/2 taza de aceite vegetal neutro en hilo',
        'Sal, pimienta blanca y 1 pizca de orégano seco',
      ],
      instructions: [
        {
          name: 'Saltear el ají amarillo y los ajos',
          text: 'Corta los ajíes amarillos limpios en tiras y saltéalos 3 minutos en sartén con una cucharadita de aceite y los ajos hasta que suelten aroma sin quemarse.',
        },
        {
          name: 'Licuar la base de huacatay y queso',
          text: 'Lleva el ají tibio a la licuadora con las hojas de huacatay, el queso fresco, la leche evaporada, la mostaza, el vinagre, la sal y el orégano.',
        },
        {
          name: 'Emulsionar con aceite en hilo',
          text: 'Con la licuadora encendida a velocidad media, vierte el aceite vegetal en un hilo fino y constante hasta lograr la textura cremosa y verde pálido de pollería.',
        },
        {
          name: 'Rectificar acidez y enfriar',
          text: 'Ajusta sal y gotas de limón o vinagre al gusto. Refrigera 20 minutos en frasco hermético antes de servir con pollo a la brasa y papas fritas.',
        },
      ],
    },
  },
  'como-hacer-aji-de-polleria-casera-paso-a-paso': {
    seoTitle: 'Ají de Pollería Casero Fácil en 10 Minutos',
    metaDescription:
      'Receta paso a paso de ají de pollería casero bien cremoso y sin amargor. Ingredientes exactos con huacatay, ají amarillo y tips para que no se corte.',
    forceRecipe: true,
  },
  'como-hacer-vinagreta-clasica-de-polleria-peruana-con-oregano-mostaza-vinagre-blanco-limon-y-toq': {
    seoTitle: 'Vinagreta de Pollería Peruana: Receta Clásica',
    metaDescription:
      'Prepara la clásica vinagreta blanca de pollería peruana en 5 minutos con orégano, mostaza, vinagre blanco, limón sutil y el punto exacto de cremosidad.',
    forceRecipe: true,
    recipeSchemaData: {
      prepTimeISO: 'PT5M',
      cookTimeISO: 'PT0M',
      totalTimeISO: 'PT5M',
      recipeYield: '1 taza (6 porciones)',
      calories: '95 kcal por porción',
      ingredients: [
        '1/2 taza de mayonesa clásica o huevo pasteurizado',
        '3 cdas de aceite vegetal neutro',
        '2 cdas de vinagre blanco de alcohol',
        '1 cda de jugo de limón sutil recién exprimido',
        '1 cda de mostaza americana o clásica',
        '1 cdta de orégano seco frotado con las manos',
        '1/2 cdta de ajo en polvo y 1/2 cdta de azúcar blanca',
        'Sal y pimienta blanca molida al gusto',
      ],
      instructions: [
        {
          name: 'Mezclar los ácidos y condimentos',
          text: 'Disuelve la sal, la pimienta blanca, el azúcar, el ajo en polvo y el orégano seco dentro del vinagre blanco y el jugo de limón.',
        },
        {
          name: 'Licuar con mayonesa y mostaza',
          text: 'Agrega la mayonesa y la mostaza al vaso de la licuadora junto con la mezcla anterior y procesa 15 segundos.',
        },
        {
          name: 'Emulsionar el aceite',
          text: 'Añade el aceite vegetal en hilo suave para dar brillo y cuerpo ligeramente fluido ideal para ensalada fresca de pollería.',
        },
      ],
    },
  },
  'receta-peruana-de-inca-kola': {
    seoTitle: 'Receta de Inca Kola Casera con Hierba Luisa',
    title: 'Cómo Hacer Inca Kola Casera: Receta Peruana con Hierba Luisa',
    metaDescription:
      'Aprende a preparar Inca Kola casera paso a paso con infusión concentrada de hierba luisa fresca, limón sutil, jarabe simple y agua con gas bien helada.',
    forceRecipe: true,
    recipeSchemaData: {
      prepTimeISO: 'PT10M',
      cookTimeISO: 'PT15M',
      totalTimeISO: 'PT25M',
      recipeYield: '1.5 litros (6 vasos)',
      calories: '110 kcal por vaso',
      ingredients: [
        '1 atado generoso de hojas frescas de hierba luisa (lemongrass)',
        '500 ml de agua filtrada para la infusión concentrada',
        '180 g de azúcar blanca refinada',
        '1 cdta de esencia de vainilla clara o chicle natural (opcional)',
        '2 cdas de jugo de limón sutil fresco',
        '1 pizca de cúrcuma en polvo o colorante amarillo vegetal',
        '1 litro de agua mineral con gas bien helada',
        'Hielo en cubos al gusto',
      ],
      instructions: [
        {
          name: 'Preparar la infusión concentrada de hierba luisa',
          text: 'Lava y machaca ligeramente las hojas y tallos de hierba luisa. Hiérvelos en 500 ml de agua durante 10 minutos a fuego bajo y reposa tapado 10 minutos más.',
        },
        {
          name: 'Hacer el jarabe dorado aromático',
          text: 'Cuela la infusión caliente, disuelve el azúcar blanca hasta formar un almíbar ligero y añade la pizca de cúrcuma (o colorante amarillo) y la esencia de vainilla.',
        },
        {
          name: 'Enfriar y equilibrar con limón sutil',
          text: 'Deja enfriar por completo el concentrado en refrigeración y mezcla el jugo de limón sutil para equilibrar el dulzor.',
        },
        {
          name: 'Carbonatar al momento de servir',
          text: 'Sirve 1 parte de jarabe dorado frío por 2 partes de agua con gas bien helada sobre cubos de hielo y remueve suavemente para conservar las burbujas.',
        },
      ],
    },
  },
  'pan-frances-peruano-de-panaderia-de-barrio-miga-suave-corteza-crocante-y-raya-al-medio': {
    seoTitle: 'Pan Francés Peruano Casero: Crocante y Suave',
    metaDescription:
      'Receta de pan francés peruano de panadería con corteza crocante, miga suave y raya al medio. Medidas en gramos, levado exacto y truco del vapor en horno casero.',
    forceRecipe: true,
    recipeSchemaData: {
      prepTimeISO: 'PT25M',
      cookTimeISO: 'PT18M',
      totalTimeISO: 'PT2H15M',
      recipeYield: '12 panes franceses',
      calories: '165 kcal por pan',
      ingredients: [
        '500 g de harina panadera (fuerte, sin preparar)',
        '300 ml de agua tibia (60% de hidratación)',
        '7 g de levadura seca instantánea (o 20 g fresca)',
        '10 g de sal fina',
        '15 g de azúcar blanca',
        '20 g de manteca vegetal a temperatura ambiente',
        'Harina extra para espolvorear la mesa',
      ],
      instructions: [
        {
          name: 'Amasado hasta punto ventana',
          text: 'Mezcla la harina, levadura, azúcar y agua. Amasa 5 minutos, suma la sal y la manteca vegetal y continúa amasando 10 minutos hasta lograr una masa elástica y lisa.',
        },
        {
          name: 'Primer levado y boleado de 65 g',
          text: 'Fermenta tapado 45 minutos hasta duplicar volumen. Divide en 12 bolitas de unos 65 g, bolea con tensión y reposa 15 minutos tapadas.',
        },
        {
          name: 'Marcar la raya clásica al medio',
          text: 'Presiona el centro de cada bolita con un palito enharinado casi hasta la base, colócalas boca abajo sobre un lienzo enharinado y fermenta 40 minutos más.',
        },
        {
          name: 'Hornear con vapor a 220 °C',
          text: 'Voltea los panes en la bandeja caliente con la raya hacia arriba, genera vapor vertiendo agua hirviendo en una fuente inferior y hornea 16 a 18 minutos hasta dorar.',
        },
      ],
    },
  },
  'receta-de-ceviche-de-chocho': {
    seoTitle: 'Cevichocho Peruano (Ceviche de Chocho o Tarwi)',
    title: 'Cevichocho Peruano: Receta de Ceviche de Chocho (Tarwi) Paso a Paso',
    metaDescription:
      'Prepara el auténtico cevichocho peruano (ceviche de chocho o tarwi) de Áncash: proteína vegetal, limón sutil, ají limo, cebolla roja y cancha serrana.',
    forceRecipe: true,
  },
  'receta-de-chorizo-arequipeno': {
    seoTitle: 'Chorizo Arequipeño Casero: Receta Tradicional',
    metaDescription:
      'Cómo hacer chorizo arequipeño casero con carne de cerdo, ají panca, vinagre de chicha, comino y ajo. El adobo exacto para freírlo jugoso y bien sazonado.',
    forceRecipe: true,
  },
  'cocina-nikkei-asado-de-tira-nitsuke-braseado-3-horas-en-sillao-mirin-aji-panca-y-kion-con-pure-de-papa-amarilla': {
    seoTitle: 'Asado de Tira Nitsuke Nikkei: Receta Paso a Paso',
    metaDescription:
      'Receta de asado de tira nitsuke al estilo nikkei peruano: braseado lento de 3 horas en sillao, mirin, ají panca y kion con puré sedoso de papa amarilla.',
    forceRecipe: true,
  },
  'cuanto-dura-la-salsa-huancaina-casera-en-la-refrigeradora': {
    seoTitle: '¿Cuánto Dura la Salsa Huancaína en el Refri?',
    metaDescription:
      'La salsa huancaína casera dura 3 a 5 días en refrigeración (4 °C). Mira la tabla de congelación, cómo evitar que se corte y las 4 señales de alerta.',
    forceInformational: true,
    ctaRecipe: {
      title: '¿Quieres prepararla fresca desde cero?',
      href: '/platos/receta-de-papa-a-la-huancaina/',
      buttonLabel: 'Ver Receta de Papa a la Huancaína →',
    },
  },
  'como-guardar-mazamorra-en-la-refrigeradora-para-que-no-se-malogre': {
    seoTitle: '¿Cuánto Dura la Mazamorra en el Refri Sin Aguarse?',
    metaDescription:
      'Guarda mazamorra morada en la refrigeradora de 3 a 5 días sin que se vuelva agua: truco de la cuchara limpia, film a contacto y cuándo ya no consumirla.',
    forceInformational: true,
    ctaRecipe: {
      title: '¿Se te aguó la mazamorra al enfriarse?',
      href: '/rescate-culinario-y-tecnicas/por-que-la-mazamorra-morada-se-vuelve-agua-al-enfriarse-el-error-de-la-cuchara-usada/',
      buttonLabel: 'Ver Cómo Evitar que se Vuelva Agua →',
    },
  },
  'como-guardar-aji-de-gallina-en-la-refrigeradora-para-que-no-se-malogre': {
    seoTitle: '¿Cuánto Dura el Ají de Gallina en el Refrigerador?',
    metaDescription:
      'El ají de gallina dura 3 a 4 días en refri y hasta 2 meses congelado. Aprende cómo recalentarlo con leche o caldo para que no se corte ni espese de más.',
    forceInformational: true,
    ctaRecipe: {
      title: '¿Buscas la receta criolla paso a paso?',
      href: '/platos/receta-de-aji-de-gallina/',
      buttonLabel: 'Ver Receta de Ají de Gallina →',
    },
  },
  'como-guardar-causa-limena-en-la-refrigeradora-para-que-no-se-malogre': {
    seoTitle: 'Cómo Guardar Causa Limeña Sin que se Reseque',
    metaDescription:
      'Conserva la causa limeña en la refrigeradora 2 a 3 días sin que la papa amarilla se endurezca ni la palta se oxide. Envases, temperatura y tips de chef.',
    forceInformational: true,
    ctaRecipe: {
      title: '¿Vas a preparar causa limeña hoy?',
      href: '/platos/receta-de-causa-limena/',
      buttonLabel: 'Ver Receta de Causa Limeña →',
    },
  },
  'cuanto-dura-el-aji-de-polleria-casero-en-la-refrigeradora': {
    seoTitle: '¿Cuánto Dura el Ají de Pollería en el Refri?',
    metaDescription:
      'El ají de pollería casero dura 3 a 4 días (con huevo) o hasta 7 días (con queso y leche) a 4 °C. Frasco ideal, oxidación del huacatay y señales de mal estado.',
    forceInformational: true,
    ctaRecipe: {
      title: 'Prepara un lote fresco en 10 minutos',
      href: '/rescate-culinario-y-tecnicas/como-hacer-el-aji-de-polleria-peruano-autentico-con-huacatay-aji-amarillo-leche-mostaza-y-huevo/',
      buttonLabel: 'Ver Receta de Ají de Pollería →',
    },
  },
  'como-organizar-una-chocolatada-navidena-peruana-para-50-100-y-200-ninos-cantidades-exactas-de-l': {
    seoTitle: 'Chocolatada Navideña para 50, 100 y 200 Niños',
    metaDescription:
      'Cantidades exactas de tabletas de chocolate, tarros de leche evaporada, azúcar, canela, agua y panetones para organizar una chocolatada navideña peruana.',
    forceInformational: true,
    ctaRecipe: {
      title: '¿Buscas la receta tradicional de olla para casa?',
      href: '/cafe-cacao-y-chocolateria-peruana/chocolatada-peruana-de-olla-tradicional-con-clavo-canela-y-cacao-cusqueno/',
      buttonLabel: 'Ver Receta de Chocolatada de Olla →',
    },
  },
  'paneton-peruano-casero-de-navidad-con-frutas-confitadas-pasas-borrachas-al-pisco-y-esencia': {
    seoTitle: 'Panetón Peruano Casero: Receta Esponjosa',
    metaDescription:
      'Prepara panetón peruano casero con miga en hebras, frutas confitadas, pasas al pisco y aroma navideño. Fórmula exacta de esponja, amasado y horneado.',
    forceRecipe: true,
    recipeSchemaData: {
      prepTimeISO: 'PT45M',
      cookTimeISO: 'PT45M',
      totalTimeISO: 'PT4H30M',
      recipeYield: '2 panetones de 900 g',
      calories: '320 kcal por tajada',
      ingredients: [
        '1 kg de harina panadera de fuerza',
        '250 g de azúcar blanca',
        '200 g de mantequilla sin sal fría en cubos',
        '8 yemas de huevo + 2 huevos enteros',
        '300 ml de leche tibia o agua',
        '25 g de levadura seca (o 60 g fresca)',
        '250 g de frutas confitadas y 200 g de pasas maceradas en pisco',
        '1 cda de esencia de panetón, ralladura de naranja, 1 cdta de sal y 2 cdas de miel',
      ],
      instructions: [
        {
          name: 'Preparar el prefermento (esponja)',
          text: 'Mezcla 200 g de harina, la levadura, 200 ml de agua tibia y 1 cda de azúcar. Deja fermentar 45 minutos hasta que triplique su volumen y burbujee.',
        },
        {
          name: 'Amasar hasta desarrollar gluten elástico',
          text: 'Incorpora el resto de harina, azúcar, huevos, yemas, miel, esencia de panetón y leche. Amasa hasta lograr elasticidad y agrega la mantequilla en cubos poco a poco.',
        },
        {
          name: 'Integrar pasas al pisco y frutas confitadas',
          text: 'Escurre bien las pasas, enharínalas junto con las frutas confitadas e intégralas suavemente a la masa. Divide en dos pirotines de 1 kg y deja levar hasta 2 cm del borde.',
        },
        {
          name: 'Corte en cruz, horneado y enfriado boca abajo',
          text: 'Haz un corte en cruz en la cúpula con un cubito de mantequilla, hornea a 170 °C durante 42 a 48 minutos y enfría colgado boca abajo para que no se hunda.',
        },
      ],
    },
  },
  'arroz-arabe-peruano-de-navidad-con-fideos-cabello-de-angel-coca-cola-pasas-pecanas-y-tocino': {
    seoTitle: 'Arroz Árabe Peruano Navideño: Receta Graneada',
    metaDescription:
      'Prepara el clásico arroz árabe peruano de Navidad con fideos cabello de ángel dorados, Coca-Cola, pasas rubias, pecanas y tocino crujiente paso a paso.',
    forceRecipe: true,
    recipeSchemaData: {
      prepTimeISO: 'PT15M',
      cookTimeISO: 'PT25M',
      totalTimeISO: 'PT40M',
      recipeYield: '8 porciones',
      calories: '340 kcal por porción',
      ingredients: [
        '3 tazas de arroz grano largo lavado y escurrido',
        '150 g de fideos cabello de ángel partidos',
        '2.5 tazas de Coca-Cola (gaseosa cola negra) + 1 taza de agua',
        '150 g de tocino ahumado picado en cubos',
        '100 g de pasas negras o rubias hidratadas',
        '100 g de pecanas tostadas picadas',
        '2 cdas de mantequilla, 1 cda de ajo molido y sal al gusto',
      ],
      instructions: [
        {
          name: 'Dorar el tocino y los fideos cabello de ángel',
          text: 'Sofríe el tocino en olla hasta que esté crocante y resérvalo. En la misma grasa con mantequilla, tuesta los fideos cabello de ángel hasta que tomen color caramelo parejo.',
        },
        {
          name: 'Nacarar el arroz con ajo',
          text: 'Agrega el ajo molido 30 segundos, incorpora el arroz escurrido y mueve 2 minutos para sellar el grano.',
        },
        {
          name: 'Cocinar con Coca-Cola y agua',
          text: 'Vierte la Coca-Cola, el agua y la sal. Cuando rompa hervor, baja el fuego al mínimo, tapa y cocina 18 a 20 minutos hasta que quede bien graneado.',
        },
        {
          name: 'Integrar pasas, pecanas y tocino',
          text: 'Con el fuego apagado, esponja el arroz con tenedor e incorpora las pasas, el tocino crocante y las pecanas tostadas antes de servir.',
        },
      ],
    },
  },
  'salmuera-humeda-y-seca-para-pavo-navideno-peruano-el-metodo-cientifico-para-que-la-pechuga-nunc': {
    seoTitle: 'Salmuera y Aderezo para Pavo Navideño Jugoso',
    metaDescription:
      'Proporción exacta de salmuera húmeda y aderezo peruano con ají panca y cerveza negra para que la pechuga del pavo navideño quede siempre jugosa.',
    forceRecipe: true,
  },
  'receta-de-ceviche': {
    seoTitle: 'Ceviche Peruano Clásico: Receta Auténtica',
    metaDescription:
      'Aprende a preparar ceviche peruano clásico paso a paso: pescado fresco, leche de tigre al instante, limón sutil sin amargor, ají limo, camote y choclo.',
    forceRecipe: true,
  },
  'receta-de-lomo-saltado': {
    seoTitle: 'Lomo Saltado Peruano al Wok: Receta Clásica',
    metaDescription:
      'Receta tradicional de lomo saltado peruano jugoso y ahumado: corte de carne ideal, fuego vivo al wok, sillao, vinagre tinto, cebolla crocante y papas fritas.',
    forceRecipe: true,
  },
  'receta-de-aji-de-gallina': {
    seoTitle: 'Ají de Gallina Peruano Cremoso: Receta Fácil',
    metaDescription:
      'Prepara el auténtico ají de gallina peruano bien cremoso con pasta de ají amarillo, pan remojado en leche, queso parmesano, pecanas y papa amarilla.',
    forceRecipe: true,
  },
  'receta-de-arroz-con-pollo': {
    seoTitle: 'Arroz con Pollo Peruano al Culantro: Receta',
    metaDescription:
      'Receta de arroz con pollo peruano bien verde y graneado con culantro licuado, chicha de jora o cerveza negra, ají amarillo, arvejas y sarsa criolla.',
    forceRecipe: true,
  },
  'receta-de-causa-limena': {
    seoTitle: 'Causa Limeña de Pollo: Receta Peruana Clásica',
    metaDescription:
      'Cómo hacer causa limeña tradicional con papa amarilla prensada en caliente, pasta de ají amarillo, limón sutil, relleno de pollo con mayonesa y palta.',
    forceRecipe: true,
  },
  'receta-de-papa-a-la-huancaina': {
    seoTitle: 'Papa a la Huancaína: Receta Original Cremosa',
    metaDescription:
      'Receta peruana de papa a la huancaína con salsa cremosa de ají amarillo sofrito, queso fresco, leche evaporada y galleta de soda paso a paso.',
    forceRecipe: true,
  },
  'receta-de-pollo-a-la-brasa': {
    seoTitle: 'Pollo a la Brasa Peruano Casero al Horno',
    metaDescription:
      'Prepara pollo a la brasa peruano en casa con el aderezo original de cerveza negra, romero, comino, sillao y ají panca para piel crocante y carne jugosa.',
    forceRecipe: true,
  },
  'receta-de-pachamanca': {
    seoTitle: 'Pachamanca a la Olla Peruana: Receta Paso a Paso',
    metaDescription:
      'Receta de pachamanca peruana a la olla con marinado de chincho, huacatay, ají panca y chicha de jora, carnes tiernas, papas, camotes, habas y humitas.',
    forceRecipe: true,
  },
  'receta-de-anticuchos-de-corazon': {
    seoTitle: 'Anticuchos de Corazón Peruanos: Receta Original',
    metaDescription:
      'Aprende el aderezo exacto de anticuchos de corazón peruanos con ají panca, vinagre tinto, comino y orégano para servir con papa dorada, choclo y ají.',
    forceRecipe: true,
  },
  'receta-de-rocoto-relleno': {
    seoTitle: 'Rocoto Relleno Arequipeño: Receta Tradicional',
    metaDescription:
      'Receta arequipeña de rocoto relleno con carne picada a cuchillo, maní tostado, pasas y queso gratinado, con el truco exacto para quitar el exceso de picor.',
    forceRecipe: true,
  },
  'receta-peruana-de-suspiro-a-la-limena': {
    seoTitle: 'Suspiro a la Limeña: Receta Tradicional Fácil',
    metaDescription:
      'Prepara suspiro a la limeña auténtico con manjarblanco de yemas al punto exacto y merengue italiano perfumado al vino oporto y canela molida.',
    forceRecipe: true,
  },
  'receta-peruana-de-chicha-morada': {
    seoTitle: 'Chicha Morada Peruana: Receta Tradicional',
    metaDescription:
      'Cómo hacer chicha morada peruana auténtica con maíz morado, cáscara de piña, membrillo, canela, clavo de olor y limón sutil recién exprimido.',
    forceRecipe: true,
  },
};

export function isNoIndexPost(post: Pick<Post, 'category' | 'slug'>): boolean {
  return post.category === 'top' || post.slug.includes('-creada-por-');
}

export function isInformationalNonRecipe(post: Pick<Post, 'category' | 'slug' | 'title'>): boolean {
  const override = CURATED_POST_OVERRIDES[post.slug];
  if (override?.forceRecipe) return false;
  if (override?.forceInformational) return true;
  if (NON_RECIPE_CATEGORIES.has(post.category)) return true;
  if (INFORMATIONAL_SLUG_RE.test(post.slug)) return true;
  return false;
}

export function resolveCanonicalForTopPost(
  slug: string,
  allPosts: Pick<Post, 'category' | 'slug'>[]
): string | null {
  if (!slug.includes('-creada-por-')) return null;
  const dish = slug.split('-creada-por-')[0];
  const explicitMap: Record<string, string> = {
    ceviche: '/platos/receta-de-ceviche/',
    'lomo-saltado': '/platos/receta-de-lomo-saltado/',
    'aji-de-gallina': '/platos/receta-de-aji-de-gallina/',
    'arroz-con-pollo': '/platos/receta-de-arroz-con-pollo/',
    'pollo-a-la-brasa': '/platos/receta-de-pollo-a-la-brasa/',
    'causa-limena': '/platos/receta-de-causa-limena/',
    pachamanca: '/platos/receta-de-pachamanca/',
    anticuchos: '/platos/receta-de-anticuchos-de-corazon/',
    'rocoto-relleno': '/platos/receta-de-rocoto-relleno/',
    'papa-a-la-huancaina': '/platos/receta-de-papa-a-la-huancaina/',
    'suspiro-a-la-limena': '/postres/receta-peruana-de-suspiro-a-la-limena/',
    'chicha-morada': '/bebidas/receta-peruana-de-chicha-morada/',
  };
  if (explicitMap[dish]) return explicitMap[dish];

  const preferredCategories = new Set(['platos', 'postres', 'bebidas', 'arroz', 'salsas']);
  const candidates = [`receta-de-${dish}`, `receta-peruana-de-${dish}`, dish];
  for (const c of candidates) {
    const hit = allPosts.find((p) => p.slug === c && preferredCategories.has(p.category));
    if (hit) return `/${hit.category}/${hit.slug}/`;
  }
  return null;
}

export function buildCleanSeoTitle(post: Pick<Post, 'slug' | 'title' | 'seoTitle'>): string {
  const override = CURATED_POST_OVERRIDES[post.slug];
  if (override?.seoTitle) return override.seoTitle;

  let raw = (post.seoTitle || post.title || 'Recetas Peruanas').trim();

  // Strip repeated brand and generic boilerplate suffixes/prefixes
  raw = raw
    .replace(/\s*[|–—-]\s*Recetas de Per[uú]\s*$/gi, '')
    .replace(/\s*[|–—-]\s*Recetas de Per[uú]\s*$/gi, '')
    .replace(/\s*[|–—-]\s*(Gu[ií]a\s+Completa|Gu[ií]a\s+Paso\s+a\s+Paso|Consejos\s+Pr[aá]cticos|Receta\s+F[aá]cil\s+y\s+Deliciosa|Receta\s+F[aá]cil)\s*$/gi, '')
    .replace(/^Gu[ií]a\s+202\d:\s*/i, '')
    .replace(/\s+/g, ' ')
    .trim();

  if (raw.length > 56) {
    raw = raw.replace(/^Receta\s+Tradicional:\s*/i, '').trim();
  }

  if (raw.length <= 56) return raw;

  // Try natural cut before parentheses or dash/colon if meaningful
  const parenIdx = raw.indexOf(' (');
  if (parenIdx >= 22 && parenIdx <= 56) {
    return raw.slice(0, parenIdx).trim();
  }

  for (const sep of [' — ', ' – ', ' - ', ': ']) {
    const idx = raw.indexOf(sep);
    if (idx >= 24 && idx <= 56) {
      return raw.slice(0, idx).trim();
    }
  }

  // Fallback: clean word boundary trim at <= 56 chars
  const trimmed = raw
    .slice(0, 56)
    .replace(/\s+\S*$/, '')
    .replace(/[:;,.\-–—]+$/, '')
    .trim();

  return trimmed.length >= 20 ? trimmed : raw.slice(0, 56).trim();
}

function stripHtmlToPlain(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function truncateCleanSentence(text: string, maxLen = 155): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;

  // Prefer cutting at a full sentence end between 95 and maxLen
  const slice = clean.slice(0, maxLen);
  const lastPeriod = Math.max(slice.lastIndexOf('. '), slice.lastIndexOf('? '), slice.lastIndexOf('! '));
  if (lastPeriod >= 95) {
    return slice.slice(0, lastPeriod + 1).trim();
  }

  const wordSafe = slice
    .replace(/\s+\S*$/, '')
    .replace(/[,;:\-–—]+$/, '')
    .trim();
  return `${wordSafe}…`;
}

export function buildCleanMetaDescription(
  post: Pick<Post, 'slug' | 'title' | 'excerpt' | 'content' | 'metaDescription'>
): string {
  const override = CURATED_POST_OVERRIDES[post.slug];
  if (override?.metaDescription) return override.metaDescription;
  if (post.metaDescription && post.metaDescription.length >= 80) {
    return truncateCleanSentence(post.metaDescription, 155);
  }

  let candidate = (post.excerpt || '').replace(/\s+/g, ' ').trim();

  // Strip raw H2 / generator boilerplate prefixes
  candidate = candidate
    .replace(
      /^Introducci[oó]n\s+(?:a|al)\s+[^.]*?\s+(?=(?:La|El|Los|Las|En|Una|Un|Este|Esta|Estos|Estas|Cuando|Aunque|Si|Para|Conocer|Descubrir|Preparar|Guardar|Conservar|Hacer|Mantener|Aprender|Explorar|Disfrutar|Al|De|Desde|Tanto)\s+)/i,
      ''
    )
    .replace(/^Introducci[oó]n\s+(?:a|al)\s+[^:–—-]+[:–—-]\s*/i, '')
    .replace(/^Origen\s+de\s+la\s+Receta\s+[^.]*?\s+(?=(?:La|El|Los|Las|En|Un|Una)\s+)/i, '')
    .replace(/^Receta\s+Tradicional\s+de\s+[^:]+:\s*Ingredientes\s+Esenciales\s*/i, '')
    .replace(/^Gu[ií]a\s+de\s+ciencia\s+culinaria\s+y\s+rescate\s+en\s+cocina\s+peruana:\s*/i, '')
    .replace(/^Maestro\s+panadero\s+y\s+dulcer[ií]a\s+de\s+convento:\s*/i, '')
    .replace(/\.{3,}$/, '')
    .trim();

  // If excerpt still starts with "Introducción" or was truncated mid-word or too short, extract the first substantial <p> from HTML
  if (
    (!candidate ||
      /^Introducci[oó]n\b/i.test(candidate) ||
      candidate.length < 75 ||
      /\s[a-záéíóúñ]{1,2}$/i.test(candidate)) &&
    post.content
  ) {
    const pMatches = Array.from(post.content.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi));
    for (const m of pMatches) {
      const text = stripHtmlToPlain(m[1]);
      if (text.length >= 80 && !/^Quiz[aá]s tambi[eé]n te interese/i.test(text)) {
        candidate = text;
        break;
      }
    }
  }

  if (!candidate || /^Introducci[oó]n\b/i.test(candidate) || candidate.length < 40) {
    candidate = `Aprende sobre ${post.title} con nuestra guía peruana paso a paso: ingredientes exactos, tiempos reales y consejos prácticos.`;
  }

  return truncateCleanSentence(candidate, 155);
}

function getCategoryAuthenticRecipeFallback(
  category: string,
  title: string
): RecipeSchemaPayload | null {
  if (SWEET_BAKERY_CATEGORIES.has(category)) {
    return {
      prepTimeISO: 'PT30M',
      cookTimeISO: 'PT25M',
      totalTimeISO: 'PT55M',
      recipeYield: '8 a 10 porciones',
      calories: '240 kcal por porción',
      ingredients: [
        '500 g de harina de trigo sin preparar o maicena según preparación',
        '180 g de mantequilla sin sal o manteca vegetal',
        '180 g de azúcar blanca, rubia o chancaca rallada',
        '3 huevos frescos o 4 yemas a temperatura ambiente',
        '200 ml de leche evaporada o agua tibia de anís',
        '1 cdta de esencia de vainilla, canela molida y ralladura cítrica',
        '1 pizca de sal marina fina',
      ],
      instructions: [
        {
          name: 'Preparar y pesar ingredientes a temperatura ambiente',
          text: `Pesa con exactitud la harina, la materia grasa y el azúcar para ${title}. Tamiza los secos para lograr una textura aireada y uniforme.`,
        },
        {
          name: 'Cremado o amasado controlado',
          text: 'Integra la materia grasa con el azúcar y los huevos, luego suma los ingredientes secos y líquidos aromáticos (anís, leche o canela) sin sobretrabajar la masa.',
        },
        {
          name: 'Reposo y formado artesanal',
          text: 'Deja reposar la masa el tiempo indicado para relajar el gluten o activar la levadura, y forma las piezas de tamaño uniforme sobre bandeja engrasada.',
        },
        {
          name: 'Horneado preciso y enfriado',
          text: 'Hornea a temperatura precalentada entre 170 °C y 190 °C hasta dorar ligeramente. Deja enfriar sobre rejilla antes de servir.',
        },
      ],
    };
  }

  if (category === 'cafe-cacao-y-chocolateria-peruana') {
    return {
      prepTimeISO: 'PT10M',
      cookTimeISO: 'PT12M',
      totalTimeISO: 'PT22M',
      recipeYield: '4 tazas',
      calories: '180 kcal por taza',
      ingredients: [
        '100 g de pasta pura de cacao peruano (Cusco o Amazonas) o café de origen molido',
        '750 ml de agua filtrada o leche fresca entera',
        '2 ramas de canela entera y 3 clavos de olor',
        '1 cáscara de naranja fresca sin parte blanca',
        'Azúcar rubia o panela orgánica al gusto',
      ],
      instructions: [
        {
          name: 'Infusionar las especias aromáticas',
          text: `Hierve el agua con la canela, el clavo de olor y la cáscara de naranja durante 5 minutos para crear una base perfumada para ${title}.`,
        },
        {
          name: 'Disolver o extraer el cacao/café a temperatura controlada',
          text: 'Baja el fuego para no quemar los aromas, integra el cacao picado (o realiza la extracción del café a 90–92 °C) y remueve constantemente.',
        },
        {
          name: 'Equilibrar cuerpo y dulzor',
          text: 'Añade la leche y endulza al gusto con panela o azúcar rubia. Sirve caliente de inmediato.',
        },
      ],
    };
  }

  if (DRINK_CATEGORIES.has(category)) {
    return {
      prepTimeISO: 'PT10M',
      cookTimeISO: 'PT10M',
      totalTimeISO: 'PT20M',
      recipeYield: '4 vasos',
      calories: '130 kcal por vaso',
      ingredients: [
        '500 g de fruta fresca peruana o hierbas aromáticas seleccionadas',
        '1 litro de agua filtrada o agua con gas fría',
        '2 cdas de jugo de limón sutil recién exprimido',
        'Jarabe de goma, miel o panela al gusto',
        'Cubos de hielo cristalino y hojas frescas para perfumar',
      ],
      instructions: [
        {
          name: 'Lavar y extraer la base aromática',
          text: `Selecciona insumos frescos para ${title} y prepara la infusión, maceración o pulpa base conservando sus aceites esenciales.`,
        },
        {
          name: 'Equilibrar acidez y dulzor',
          text: 'Cuela finamente, añade el endulzante elegido y ajusta con jugo de limón sutil recién exprimido.',
        },
        {
          name: 'Servir a la temperatura ideal',
          text: 'Combina con hielo abundante o sirve caliente según la bebida, decorando justo antes de llevar a la mesa.',
        },
      ],
    };
  }

  return null;
}

export function applySeoEnhancements(post: Post): Post {
  const enhanced: Post = {
    ...post,
    categoryName: normalizeCategoryName(post.category, post.categoryName),
  };

  // 1. Apply curated Quick Win / Christmas / Flagship overrides
  const override = CURATED_POST_OVERRIDES[enhanced.slug];
  if (override) {
    if (override.title) enhanced.title = override.title;
    enhanced.seoTitle = override.seoTitle;
    enhanced.metaDescription = override.metaDescription;
    if (override.recipeSchemaData) {
      enhanced.recipeSchemaData = override.recipeSchemaData;
      enhanced.schemaType = 'Recipe';
    }
    if (override.ctaRecipe) {
      enhanced.ctaRecipe = override.ctaRecipe;
    }
    if (override.faqs) {
      enhanced.faqs = override.faqs;
    }
  }

  // 2. Strip mismatched secondaryImage (appliances/fridge/random generated pools) & its inline <figure>
  if (
    enhanced.secondaryImage &&
    (BAD_SECONDARY_IMAGE_RE.test(enhanced.secondaryImage) ||
      (enhanced.isGenerated2026 && enhanced.secondaryImage !== enhanced.featuredImage))
  ) {
    const badSec = enhanced.secondaryImage;
    delete enhanced.secondaryImage;
    if (enhanced.content && enhanced.content.includes(badSec)) {
      const escaped = badSec.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      enhanced.content = enhanced.content.replace(
        new RegExp(`<figure[\\s\\S]*?${escaped}[\\s\\S]*?<\\/figure>`, 'gi'),
        ''
      );
    }
  }

  // 3. Fix generic savory placeholder ("800 g de proteína... cebolla roja... ají panca...") on non-savory or informational generated posts
  const hasGenericSavory =
    Boolean(enhanced.content?.includes('800 g de proteína o insumo principal fresco')) ||
    Boolean(
      enhanced.recipeSchemaData?.ingredients?.some((i) =>
        i.includes('800 g de proteína o insumo principal fresco')
      )
    );

  if (hasGenericSavory) {
    const informational = isInformationalNonRecipe(enhanced);
    const domainRecipe = !informational
      ? override?.recipeSchemaData ||
        getCategoryAuthenticRecipeFallback(enhanced.category, enhanced.title)
      : null;

    if (informational) {
      delete enhanced.recipeSchemaData;
      enhanced.schemaType = 'BlogPosting';
    } else if (domainRecipe) {
      enhanced.recipeSchemaData = domainRecipe;
      if (enhanced.content) {
        const ulHtml = `<ul>\n${domainRecipe.ingredients
          .map((ing) => `  <li>${ing}</li>`)
          .join('\n')}\n</ul>`;
        const olHtml = `<ol>\n${domainRecipe.instructions
          .map(
            (st, i) =>
              `  <li id="paso-${i + 1}"><strong>${st.name}:</strong> ${st.text}</li>`
          )
          .join('\n')}\n</ol>`;
        enhanced.content = enhanced.content
          .replace(
            /<ul>[\s\S]*?800 g de prote[ií]na o insumo principal fresco[\s\S]*?<\/ul>/i,
            ulHtml
          )
          .replace(
            /<ol>[\s\S]*?Sudado lento del aderezo peruano[\s\S]*?<\/ol>/i,
            olHtml
          );
      }
      if (enhanced.keyTakeaways) {
        enhanced.keyTakeaways = enhanced.keyTakeaways.filter(
          (k) => !/aderezo peruano \(cebolla roja, ajo y pasta de aj[ií]/i.test(k)
        );
      }
      if (enhanced.faqs) {
        enhanced.faqs = enhanced.faqs.map((f) => ({
          question: f.question,
          answer: f.answer
            .replace(
              /\s*Adem[aá]s, respetar el tiempo de sudado del aderezo base \(cebolla roja, ajo y pasta de aj[ií][^.]+\./gi,
              ''
            )
            .trim(),
        }));
      }
    }
  }

  // 4. Enforce non-recipe schema classification on informational posts
  if (isInformationalNonRecipe(enhanced)) {
    enhanced.schemaType = 'BlogPosting';
    delete enhanced.recipeSchemaData;
  }

  return enhanced;
}
