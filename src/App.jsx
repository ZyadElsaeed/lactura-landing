const EMAIL = 'lacturabiotechnolog@gmail.com'
const FACEBOOK = 'https://www.facebook.com/share/1DuYt9fY4j/'

const steps = [
  { t: 'مخلفات الجبن', d: 'الشرش الناتج من تصنيع الجبن في دمياط، وكان يُلقى كمخلّف يضر البيئة.' },
  { t: 'بكتيريا Bacillus subtilis KL88', d: 'سلالة مطفّرة بالـ EMS تنتج إنزيم بيتا-جالاكتوزيداز بكفاءة عالية.' },
  { t: 'إنزيم نقي', d: 'تنقية جزئية بترسيب كبريتات الأمونيوم 70% ثم الديلزة.' },
  { t: 'قطرات Lactura', d: 'إنزيم جاهز للاستخدام يساعد على هضم اللاكتوز.' },
]

const stats = [
  { n: '173×', l: 'زيادة في إنتاج الإنزيم مقارنة بالسلالة الأصلية' },
  { n: '73.01', l: 'وحدة/مل أعلى نشاط للإنزيم في المطفّر' },
  { n: '112', l: 'وحدة/مل أقصى نشاط بعد تحسين الشرش' },
]

export default function App() {
  return (
    <>
      <header className="nav">
        <a href="#top" className="brand"><img src="/logo.png" alt="Lactura" /></a>
        <nav>
          <a href="#how">كيف يعمل</a>
          <a href="#products">المنتجات</a>
          <a href="#science">العلم</a>
          <a href="#contact" className="btn small">تواصل معنا</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-text">
            <h1>قطرة واحدة.<br />صفر لاكتوز.</h1>
            <p>
              Lactura قطرات إنزيم اللاكتيز تساعد جسمك على هضم اللاكتوز، فتستمتع بالحليب
              ومنتجاته بدون انتفاخ أو مغص.
            </p>
            <div className="actions">
              <a className="btn" href={FACEBOOK} target="_blank" rel="noreferrer">تابعنا على فيسبوك</a>
              <a className="btn ghost" href={`mailto:${EMAIL}`}>راسلنا</a>
            </div>
          </div>
          <div className="hero-img">
            <img src="/product-30.png" alt="عبوة Lactura 30 مل" />
          </div>
        </section>

        <section id="how" className="how">
          <div className="wrap">
            <h2>كيف يعمل؟</h2>
            <div className="split">
              <div className="mol">
                <div className="mol-box">لاكتوز</div>
                <div className="mol-arrow">
                  <span>إنزيم اللاكتيز</span>
                  <svg viewBox="0 0 120 20" aria-hidden="true"><path d="M2 10h108m0 0-9-7m9 7-9 7" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
                <div className="mol-out">
                  <div className="mol-box g">جلوكوز</div>
                  <div className="mol-box g">جالاكتوز</div>
                </div>
              </div>
              <p className="lead">
                عدم تحمّل اللاكتوز يحدث عندما لا يفرز الجسم كمية كافية من إنزيم اللاكتيز.
                قطرات Lactura تعوّض هذا الإنزيم، فيتفكك اللاكتوز إلى سكرين بسيطين يسهل امتصاصهما.
              </p>
            </div>
          </div>
        </section>

        <section id="products" className="products">
          <div className="wrap">
            <h2>اختار العبوة المناسبة</h2>
            <div className="grid2">
              <article className="card">
                <img src="/product-15.png" alt="عبوة Lactura 15 مل" />
                <h3>عبوة 15 مل</h3>
                <p>مناسبة للتجربة وللسفر وللاستخدام الشخصي.</p>
              </article>
              <article className="card">
                <img src="/product-30.png" alt="عبوة Lactura 30 مل" />
                <h3>عبوة 30 مل</h3>
                <p>اقتصادية للاستخدام اليومي والعائلات.</p>
              </article>
            </div>
          </div>
        </section>

        <section id="science" className="science">
          <div className="wrap">
            <h2>من مخلفات الجبن إلى إنزيم</h2>
            <p className="lead center">
              Lactura نتيجة بحث علمي من كلية الزراعة بجامعة دمياط، يحوّل شرش الجبن إلى إنزيم
              بيتا-جالاكتوزيداز، ويتوافق مع رؤية مصر 2030 للاقتصاد الدائري.
            </p>
            <ol className="steps">
              {steps.map((s) => (
                <li key={s.t}><h3>{s.t}</h3><p>{s.d}</p></li>
              ))}
            </ol>
            <div className="stats">
              {stats.map((s) => (
                <div key={s.l}><strong>{s.n}</strong><span>{s.l}</span></div>
              ))}
            </div>
            <figure className="poster">
              <img src="/poster.png" alt="بوستر البحث العلمي" loading="lazy" />
              <figcaption>
                From Waste to Enzyme: Enhanced β-Galactosidase Production by an EMS-Induced Mutant of
                Bacillus subtilis Using Cheese Whey. إشراف: أ.د. محمد سعد، أ.د. منال زعتر. جامعة دمياط.
              </figcaption>
            </figure>
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="wrap">
            <h2>تواصل معنا</h2>
            <p className="lead center">للاستفسار أو الطلب أو التعاون، راسلنا أو تابعنا على فيسبوك.</p>
            <div className="actions center">
              <a className="btn light" href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <a className="btn ghost-light" href={FACEBOOK} target="_blank" rel="noreferrer">صفحتنا على فيسبوك</a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <img src="/logo.png" alt="" />
        <small>© {new Date().getFullYear()} Lactura. جميع الحقوق محفوظة. المنتج مكمّل غذائي وليس بديلاً عن استشارة الطبيب.</small>
      </footer>
    </>
  )
}
