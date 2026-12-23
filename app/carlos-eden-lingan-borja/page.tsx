import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';

const SITE_URL = 'https://recetasdeperu.com';
const PAGE_URL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: 'Carlos Eden Lingan Borja (Charlie Lingan) — Propietario',
  description:
    'Información oficial sobre la titularidad legal, dirección editorial, trayectoria empresarial y contacto directo de CARLOS EDEN LINGAN BORJA (Charlie Lingan), propietario de Recetasdeperu.com.',
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: 'profile',
    url: PAGE_URL,
    title: 'Carlos Eden Lingan Borja (Charlie Lingan) — Propietario de Recetasdeperu.com',
    description:
      'Conoce a CARLOS EDEN LINGAN BORJA (Charlie Lingan), fundador, propietario legal y director editorial de Recetasdeperu.com.',
    siteName: 'Recetas de Perú',
    locale: 'es_PE',
  },
};

const profileSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  '@id': `${PAGE_URL}#profilepage`,
  url: PAGE_URL,
  name: 'Carlos Eden Lingan Borja (Charlie Lingan) — Propietario de Recetasdeperu.com',
  inLanguage: 'es-PE',
  mainEntity: {
    '@type': 'Person',
    '@id': `${PAGE_URL}#person`,
    name: 'Carlos Eden Lingan Borja',
    alternateName: 'Charlie Lingan',
    email: 'info@charlielingan.com',
    url: 'https://charlielingan.com',
    sameAs: ['https://charlielingan.com'],
    jobTitle: 'Fundador, Propietario Legal y Director Editorial',
  },
};

export default function CarlosEdenLinganBorjaPage() {
  return (
    <div className="bg-warm-50 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
      />

      {/* Variant 3: Editorial Masthead Banner with Culinary Dossier Strip */}
      <section className="border-b border-warm-200 bg-gradient-to-br from-[#3b0808] via-[#1f0d0a] to-[#431407] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-accent-400/40 bg-accent-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-accent-200">
            Transparencia Editorial · Recetasdeperu.com
          </div>

          <h1 className="mt-4 font-playfair text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Carlos Eden Lingan Borja (Charlie Lingan) — Propietario de Recetasdeperu.com
          </h1>

          <p className="mt-4 max-w-3xl text-base sm:text-lg leading-relaxed text-amber-100/85">
            Ficha oficial de titularidad, responsabilidad editorial y contacto directo del fundador detrás de nuestra enciclopedia digital de gastronomía peruana, recetarios regionales y guías de cocina en casa.
          </p>

          {/* Compact 4-Item Verification Strip */}
          <dl className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 border-t border-white/15 pt-6 text-sm">
            <div className="rounded-xl bg-white/5 border border-white/10 p-4">
              <dt className="text-[11px] uppercase tracking-wider text-accent-300 font-semibold">
                Titular Legal
              </dt>
              <dd className="mt-1 font-bold text-white">CARLOS EDEN LINGAN BORJA</dd>
            </div>
            <div className="rounded-xl bg-white/5 border border-white/10 p-4">
              <dt className="text-[11px] uppercase tracking-wider text-accent-300 font-semibold">
                Nombre Público
              </dt>
              <dd className="mt-1 font-bold text-white">Charlie Lingan</dd>
            </div>
            <div className="rounded-xl bg-white/5 border border-white/10 p-4">
              <dt className="text-[11px] uppercase tracking-wider text-accent-300 font-semibold">
                Función en el Portal
              </dt>
              <dd className="mt-1 text-amber-50/90">Fundador y Director Editorial</dd>
            </div>
            <div className="rounded-xl bg-white/5 border border-white/10 p-4">
              <dt className="text-[11px] uppercase tracking-wider text-accent-300 font-semibold">
                Correo Oficial
              </dt>
              <dd className="mt-1">
                <a
                  href="mailto:info@charlielingan.com"
                  className="font-semibold text-accent-300 underline decoration-accent-400/50 underline-offset-2 hover:text-white transition-colors"
                >
                  info@charlielingan.com
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-10">
        <Breadcrumbs
          items={[
            { label: 'Inicio', href: '/' },
            { label: 'Carlos Eden Lingan Borja' },
          ]}
        />

        {/* Band 1: Culinary Niche Purpose */}
        <section className="rounded-3xl border border-warm-200 bg-white p-7 sm:p-10 shadow-sm">
          <span className="eyebrow">Propósito Gastronómico</span>
          <h2 className="mt-3 font-playfair text-2xl sm:text-3xl font-bold text-primary-900">
            Por qué creamos Recetasdeperu.com para preservar la cocina peruana paso a paso
          </h2>
          <div className="mt-5 grid gap-6 md:grid-cols-2 text-gray-700 leading-relaxed">
            <p>
              Cocinar un buen cebiche, clavar el punto exacto de un aderezo criollo de ají amarillo o sustituir insumos andinos cuando vives fuera del Perú suele fracasar cuando las recetas en internet omiten proporciones, tiempos de cocción o técnicas clave. Recetasdeperu.com nació para reunir más de 3,900 preparaciones tradicionales, menús semanales económicos, rutas de huariques limeños, cocina chifa, nikkei y picanterías regionales explicadas con claridad práctica.
            </p>
            <p>
              Cada guía de ingredientes, comparativa de ollas, woks o electrodomésticos de cocina y tabla de equivalencias para peruanos en el extranjero se elabora pensando en el ahorro real de tiempo y presupuesto. Buscamos que cualquier persona —desde principiantes hasta apasionados de los fogones— tome decisiones informadas sobre insumos y utensilios con datos honestos y pasos verificables.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <Link
              href="/platos/"
              className="rounded-full border border-primary-200 bg-primary-50 px-4 py-1.5 text-xs font-semibold text-primary-800 hover:bg-primary-600 hover:text-white transition-colors"
            >
              Platos Típicos del Perú
            </Link>
            <Link
              href="/salsas/"
              className="rounded-full border border-primary-200 bg-primary-50 px-4 py-1.5 text-xs font-semibold text-primary-800 hover:bg-primary-600 hover:text-white transition-colors"
            >
              Salsas y Aderezos Peruanos
            </Link>
            <Link
              href="/peruanos-en-el-mundo/"
              className="rounded-full border border-primary-200 bg-primary-50 px-4 py-1.5 text-xs font-semibold text-primary-800 hover:bg-primary-600 hover:text-white transition-colors"
            >
              Peruanos en el Extranjero
            </Link>
          </div>
        </section>

        {/* Band 2: Business Trajectory Credential Strip (Dark Accent Showcase) */}
        <section className="rounded-3xl bg-[#1f1210] p-7 sm:p-10 text-white shadow-md">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-accent-400">
              Credenciales y Trayectoria Empresarial
            </span>
            <h2 className="mt-2 font-playfair text-2xl sm:text-3xl font-bold text-white">
              Experiencia empresarial y marcas construidas que respaldan a Recetasdeperu.com
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-gray-300">
              Detrás de la curaduría editorial de Recetasdeperu.com se encuentra la trayectoria de Charlie Lingan como emprendedor digital y constructor de marcas consolidadas, aplicando estándares de orden, calidad de servicio y confiabilidad comercial desarrollados en proyectos reales:
            </p>
          </div>

          <div className="mt-7 grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <p className="font-playfair text-lg font-bold text-accent-300">You Minox</p>
              <p className="mt-2 text-sm leading-relaxed text-gray-300">
                Marca orientada al comercio electrónico y la educación del consumidor, donde la claridad en fichas de producto y la confianza del cliente marcan el estándar operativo.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <p className="font-playfair text-lg font-bold text-accent-300">Venzzio</p>
              <p className="mt-2 text-sm leading-relaxed text-gray-300">
                Proyecto empresarial enfocado en posicionamiento de marca digital, arquitectura web eficiente y evaluación honesta de soluciones orientadas al usuario final.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <p className="font-playfair text-lg font-bold text-accent-300">Proflimsa</p>
              <p className="mt-2 text-sm leading-relaxed text-gray-300">
                Referente de gestión operativa y comercial consolidada que aporta rigor administrativo, continuidad y vocación de transparencia a cada proyecto publicado.
              </p>
            </div>
          </div>
        </section>

        {/* Band 3: Two-column Compliance & Founder Website Reference */}
        <div className="grid gap-8 lg:grid-cols-12">
          <section className="lg:col-span-7 rounded-3xl border border-warm-200 bg-white p-7 sm:p-8 shadow-sm">
            <span className="eyebrow">Identidad y Cumplimiento</span>
            <h2 className="mt-3 font-playfair text-2xl font-bold text-primary-900">
              Titularidad legal y dirección editorial detrás de Recetasdeperu.com
            </h2>
            <p className="mt-4 text-gray-700 leading-relaxed">
              Dejamos constancia transparente de que <strong>Recetasdeperu.com</strong> es propiedad de{' '}
              <strong>CARLOS EDEN LINGAN BORJA, más conocido como Charlie Lingan</strong>, quien ejerce como fundador, propietario legal y director editorial responsable de los contenidos culinarios, las políticas del sitio y la administración general del dominio.
            </p>
            <p className="mt-4 text-gray-700 leading-relaxed">
              Esta declaración pública responde a los requisitos de transparencia de{' '}
              <strong>Google AdSense</strong>, al <strong>Acuerdo Operativo de Amazon Afiliados</strong>{' '}
              (Amazon Associates Operating Agreement) y a las directrices de calidad{' '}
              <strong>E-E-A-T de Google</strong>. Los ingresos provenientes de publicidad o enlaces de afiliación a utensilios e ingredientes no comprometen la independencia de nuestras recetas ni las recomendaciones prácticas para tu cocina.
            </p>
          </section>

          <section className="lg:col-span-5 rounded-3xl border border-accent-200 bg-accent-50/70 p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <span className="eyebrow">Sitio Web Personal</span>
              <h2 className="mt-3 font-playfair text-2xl font-bold text-primary-900">
                Conoce el ecosistema digital del fundador de Recetasdeperu.com
              </h2>
              <p className="mt-4 text-gray-700 leading-relaxed">
                Además de dirigir esta enciclopedia de cocina peruana, el titular desarrolla otros portales temáticos y proyectos digitales bajo el mismo criterio de utilidad verificable y transparencia hacia el lector. Si deseas revisar su perfil profesional completo y el resto de sus iniciativas digitales, puedes visitar el portal oficial de{' '}
                <a
                  href="https://charlielingan.com"
                  className="font-bold text-primary-700 underline decoration-primary-500 decoration-2 underline-offset-4 hover:text-primary-900 transition-colors"
                >
                  Charlie Lingan
                </a>
                .
              </p>
            </div>
            <p className="mt-6 border-t border-accent-200 pt-4 text-xs text-warm-700">
              Dominio verificado: recetasdeperu.com · Propiedad de Carlos Eden Lingan Borja.
            </p>
          </section>
        </div>

        {/* Band 4: Direct Official Contact Invitation */}
        <section className="rounded-3xl border border-primary-200 bg-gradient-to-r from-primary-50 via-white to-accent-50 p-7 sm:p-10 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="max-w-2xl">
              <span className="eyebrow">Contacto Oficial</span>
              <h2 className="mt-3 font-playfair text-2xl sm:text-3xl font-bold text-primary-900">
                Canal directo con el titular de Recetasdeperu.com para correcciones y consultas
              </h2>
              <p className="mt-3 text-gray-700 leading-relaxed">
                ¿Encontraste una medida que conviene ajustar en alguna receta, quieres sugerir un plato regional que aún no documentamos, o deseas plantear una consulta editorial o comercial vinculada a Recetasdeperu.com? Escribe directamente al correo oficial del propietario y responderemos personalmente a tu mensaje.
              </p>
            </div>
            <div className="shrink-0">
              <a
                href="mailto:info@charlielingan.com"
                className="btn btn-buy text-sm sm:text-base"
              >
                info@charlielingan.com
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
