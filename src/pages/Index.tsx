import { Button } from "@/components/ui/button";
import { LeadForm } from "@/components/LeadForm";
import { Video, Camera, Sparkles, Heart, TrendingUp, Users } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";

const Index = () => {
  const scrollToForm = () => {
    document.getElementById("lead-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[hsl(var(--primary))]/10 to-background" />
        
        <div className="container relative z-10 px-6 py-20 text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(var(--primary-glow))] bg-clip-text text-transparent">
              נמאס לך לשלם אלפי שקלים
            </span>
            <br />
            <span className="text-foreground">כל חודש על סרטוני שיווק</span>
            <br />
            <span className="text-muted-foreground text-3xl md:text-5xl">שלא מביאים תוצאות?</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-8 leading-relaxed">
            נמאס להיות תלוי בצלמים, בעורכים, במנהלי סושיאל – ולעולם לא להיות מרוצה מהתוצאה?
            <br />
            <strong className="text-secondary font-bold">זה הרגע שלך לשחרר את התלות</strong>, לגלות כמה זה קל –
            <br />
            ולערוך כמו מקצוען, לבד, מהטלפון שלך.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button variant="cta" size="lg" onClick={scrollToForm} className="min-w-[250px]">
              אני רוצה ללמוד עכשיו! 🚀
            </Button>
            <Button variant="outline" size="lg" className="min-w-[250px]">
              לצפייה בסרטון הסבר
            </Button>
          </div>

          <div className="bg-accent/50 backdrop-blur-sm border border-accent-foreground/20 rounded-2xl p-6 max-w-2xl mx-auto">
            <p className="text-lg md:text-xl font-semibold text-accent-foreground">
              🎯 בעידן שבו <span className="text-secondary font-bold">סרטון אחד נכון</span> יכול להביא לך <span className="text-primary font-bold">עשרות לקוחות חדשים</span> –
              <br />
              אסור לך לחכות שמישהו "יבחר" בך.
            </p>
          </div>
        </div>
      </section>

      {/* Video Explanation Section */}
      <section className="py-20 bg-gradient-to-b from-background to-accent/10">
        <div className="container px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">
                <span className="text-primary">גל מסבירה</span> על הקורס 🎬
              </h2>
              <p className="text-xl text-muted-foreground">
                שמעו ממני ישירות מה תלמדו בקורס ואיך זה ישנה לכם את העסק
              </p>
            </div>

            <div className="bg-card rounded-3xl overflow-hidden shadow-2xl border border-border">
              <div className="aspect-video bg-gradient-to-br from-primary/20 via-secondary/10 to-primary/20 flex items-center justify-center relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5" />
                <div className="relative z-10 text-center">
                  <div className="w-20 h-20 rounded-full bg-primary/90 backdrop-blur-sm flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform cursor-pointer shadow-lg">
                    <Video className="w-10 h-10 text-primary-foreground" />
                  </div>
                  <p className="text-lg font-semibold text-foreground">
                    לחץ להפעלת הסרטון
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    (הסרטון יתווסף בקרוב)
                  </p>
                </div>
              </div>
              <div className="p-8 bg-accent/20">
                <p className="text-center text-lg">
                  <strong className="text-primary">בסרטון:</strong> גל משתפת את הסיפור שלה, מסבירה על מבנה הקורס,
                  <br />
                  ומראה דוגמאות מעבודות התלמידים שעברו את התהליך
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-gradient-to-b from-background to-accent/20">
        <div className="container px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">
                היי, אני <span className="text-primary">גל לוי</span> 💜
              </h2>
              <div className="w-32 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-8" />
            </div>

            <div className="bg-card rounded-3xl p-8 md:p-12 shadow-2xl border border-border space-y-6 text-lg leading-relaxed">
              <p>
                שנים הייתי <strong>יוצרת תיאטרון</strong>, עם הצגות מדהימות – אבל בלי שום מושג בשיווק.
              </p>
              <p>
                תמיד נרתעתי מצלמים ועריכה – <span className="text-destructive font-semibold">זה יקר, זה טכני, זה מסובך</span>.
              </p>
              <p className="text-primary font-bold text-xl">
                ואז הגיעה הקורונה, סגרה לי את הבמה – ופתחה לי עולם חדש.
              </p>
              <p>
                למדתי לבד לצלם ולערוך, וגיליתי ש<strong className="text-secondary">זה פשוט, מרגש וממכר</strong>.
              </p>
              <p className="bg-accent/50 p-4 rounded-xl border-r-4 border-primary">
                פתאום הבנתי – <strong>אני לא תלויה באף אחד</strong>. אני יוצרת, משווקת, צומחת.
              </p>
              <p className="text-xl font-bold text-center pt-4">
                והיום – אני מלמדת בעלי עסקים בדיוק איך לעשות את זה בעצמם. ✨
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pain Points Section */}
      <section className="py-20 bg-gradient-to-b from-accent/20 to-background">
        <div className="container px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-12">
              <span className="text-destructive">נשמע מוכר?</span>
            </h2>

            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <div className="bg-card p-8 rounded-2xl shadow-lg border-2 border-destructive/20 hover:border-destructive/50 transition-colors">
                <div className="text-4xl mb-4">😰</div>
                <h3 className="text-xl font-bold mb-3">אתה בעל עסק בתחילת הדרך?</h3>
                <p className="text-muted-foreground">
                  אתה יודע שאתה חייב להופיע ברשת, אבל אין לך תקציב להפקות?
                </p>
              </div>

              <div className="bg-card p-8 rounded-2xl shadow-lg border-2 border-destructive/20 hover:border-destructive/50 transition-colors">
                <div className="text-4xl mb-4">💸</div>
                <h3 className="text-xl font-bold mb-3">נמאס לך לחכות?</h3>
                <p className="text-muted-foreground">
                  לשלם מאות ואלפי שקלים על כל סרטון, רק כדי לגלות שהתוצאה לא מייצגת אותך באמת?
                </p>
              </div>

              <div className="bg-card p-8 rounded-2xl shadow-lg border-2 border-destructive/20 hover:border-destructive/50 transition-colors">
                <div className="text-4xl mb-4">🎭</div>
                <h3 className="text-xl font-bold mb-3">פוחד מהמצלמה?</h3>
                <p className="text-muted-foreground">
                  לא יודע איך לעמוד מול מצלמה, מה להגיד, ואיך להיראות טבעי?
                </p>
              </div>

              <div className="bg-card p-8 rounded-2xl shadow-lg border-2 border-destructive/20 hover:border-destructive/50 transition-colors">
                <div className="text-4xl mb-4">⏰</div>
                <h3 className="text-xl font-bold mb-3">מפספס לקוחות?</h3>
                <p className="text-muted-foreground">
                  רוצה לבלוט, אבל בינתיים מפספס לקוחות כל יום בגלל תוכן לא מספיק טוב?
                </p>
              </div>
            </div>

            <div className="bg-primary/10 border-2 border-primary rounded-2xl p-8">
              <p className="text-2xl font-bold text-primary mb-4">
                אתה לא לבד. 🤝
              </p>
              <p className="text-lg text-muted-foreground">
                רוב בעלי העסקים נמצאים בדיוק בלופ הזה – רוצים לבלוט, אבל מפחדים מהצילום,
                <br />
                לא יודעים מאיפה להתחיל, ובינתיים מפספסים לקוחות כל יום.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-20 bg-gradient-to-b from-background to-accent/30">
        <div className="container px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-6xl font-bold mb-6">
                הפתרון: <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">קורס "סודות העריכה"</span>
              </h2>
              <p className="text-xl text-muted-foreground">
                נולד בדיוק בשבילך – בעל עסק שרוצה עצמאות שיווקית מלאה
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="bg-card p-8 rounded-2xl shadow-xl border border-primary/20 hover:shadow-2xl transition-all hover:scale-105">
                <Camera className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-2xl font-bold mb-4">איך לצלם כמו מקצוען</h3>
                <p className="text-muted-foreground">
                  סרטונים מדויקים ומרתקים ישירות מהטלפון שלך – ללא צורך במצלמה יקרה או ציוד מקצועי
                </p>
              </div>

              <div className="bg-card p-8 rounded-2xl shadow-xl border border-secondary/20 hover:shadow-2xl transition-all hover:scale-105">
                <Video className="w-12 h-12 text-secondary mb-4" />
                <h3 className="text-2xl font-bold mb-4">איך לערוך כמו מקצוען</h3>
                <p className="text-muted-foreground">
                  גם אם אתה טכנופוב מוחלט – תלמד עריכה פשוטה, מהירה ומרשימה מהנייד
                </p>
              </div>

              <div className="bg-card p-8 rounded-2xl shadow-xl border border-primary/20 hover:shadow-2xl transition-all hover:scale-105">
                <Sparkles className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-2xl font-bold mb-4">ביטחון מול המצלמה</h3>
                <p className="text-muted-foreground">
                  איך לעמוד מול מצלמה בביטחון, להיראות טבעי, ולהעביר את המסר שלך בצורה משכנעת
                </p>
              </div>

              <div className="bg-card p-8 rounded-2xl shadow-xl border border-secondary/20 hover:shadow-2xl transition-all hover:scale-105">
                <TrendingUp className="w-12 h-12 text-secondary mb-4" />
                <h3 className="text-2xl font-bold mb-4">תוכן חכם שמייצר לידים</h3>
                <p className="text-muted-foreground">
                  איך לבנות תוכן שמייצר עוקבים, מעורבות, ולקוחות אמיתיים – לא סתם צפיות
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-3xl p-10 text-center border-2 border-primary/30">
              <h3 className="text-3xl font-bold mb-6">🎁 והכי חשוב:</h3>
              <p className="text-2xl font-semibold mb-4">
                תחסוך <span className="text-secondary text-3xl">אלפי שקלים</span> כל חודש
              </p>
              <p className="text-xl text-muted-foreground">
                על עורכים, צלמים, ומנהלי סושיאל – ותקבל שליטה מלאה על התוכן שלך
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Gal Section */}
      <section className="py-20 bg-gradient-to-b from-accent/30 to-background">
        <div className="container px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-center mb-12">
              למה דווקא <span className="text-primary">גל לוי</span>?
            </h2>

            <div className="bg-card rounded-3xl p-8 md:p-12 shadow-2xl border border-border space-y-6">
              <div className="flex items-start gap-4">
                <Heart className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
                <p className="text-lg">
                  אני <strong>במאית תיאטרון</strong> עם מעל עשר שנות ניסיון בעבודה עם שחקנים – ובעיקר עם אנשים שהם לא שחקנים.
                </p>
              </div>

              <div className="flex items-start gap-4">
                <Sparkles className="w-8 h-8 text-secondary flex-shrink-0 mt-1" />
                <p className="text-lg">
                  אני יודעת לגרום לכל אחד <strong className="text-secondary">לעבור מסך</strong>, להתאהב בעצמו מול מצלמה, ולהרגיש שהוא יכול.
                </p>
              </div>

              <div className="flex items-start gap-4">
                <Users className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
                <p className="text-lg">
                  יש לי מעל <strong className="text-primary">42,000 עוקבים בטיקטוק</strong>, ואני מלמדת אותך בדיוק איך להעביר מסר חד, מעניין, ומרגש ב-40 שניות.
                </p>
              </div>

              <div className="bg-accent/50 rounded-xl p-6 border-r-4 border-secondary">
                <p className="text-xl font-semibold">
                  💜 אני לא רק מלמדת טכניקות – אני נותנת לך את הביטחון, ההשראה, והכלים להצליח.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gradient-to-b from-background to-primary/5">
        <div className="container px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-center mb-16">
              מה <span className="text-secondary">תקבל</span> מהקורס?
            </h2>

            <div className="space-y-4">
              {[
                "תלמד לערוך כמו מקצוען - גם ללא ניסיון קודם",
                "תרגיש ביטחון מול מצלמה - ותתאהב בתהליך",
                "תאהב לשווק את עצמך - בלי תחושת אי נוחות",
                "תדע בדיוק איך לבנות תוכן מראש - עם אסטרטגיה ברורה",
                "תחסוך המון כסף על אנשי מקצוע - אלפי שקלים בחודש",
                "תרגיש חופשי, עצמאי, יוצר - בעל השליטה על העסק שלך"
              ].map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 bg-card p-6 rounded-xl shadow-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center text-primary-foreground font-bold flex-shrink-0">
                    ✓
                  </div>
                  <p className="text-lg font-medium">{benefit}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section with Form */}
      <section id="lead-form" className="py-20 bg-gradient-to-b from-primary/5 to-secondary/5">
        <div className="container px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              מוכן/ה להתחיל? 🚀
            </h2>
            <p className="text-xl text-muted-foreground mb-4">
              הרשמה לקורס הקרוב של <strong className="text-primary">"סודות העריכה"</strong>
            </p>
            <div className="bg-secondary/20 border-2 border-secondary rounded-2xl p-6 mb-12 inline-block">
              <p className="text-2xl font-bold text-secondary">
                🎁 ל-5 הראשונים – שיחת ליווי אישית עם גל במתנה
              </p>
            </div>

            <LeadForm />

            <p className="text-muted-foreground mt-8">
              השאר פרטים עכשיו ותתחיל את המסע שלך לעצמאות שיווקית 💜
            </p>
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-20 bg-gradient-to-b from-secondary/5 to-background">
        <div className="container px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-12">
              הם כבר <span className="text-primary">השתחררו</span> מהתלות
            </h2>

            <div className="bg-accent/30 rounded-3xl p-10 mb-12">
              <p className="text-xl leading-relaxed">
                ✨ <strong>עשרות תלמידים</strong> כבר עברו את הקורס, למדו לערוך לבד,
                <br />
                וחוללו <span className="text-secondary font-bold text-2xl">מהפך</span> בעסק שלהם.
              </p>
            </div>

            {/* Review Videos Section */}
            <div className="mb-12">
              <h3 className="text-2xl md:text-3xl font-bold mb-8">
                שמעו מהתלמידים שלנו 🎬
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3].map((index) => (
                  <div
                    key={index}
                    className="bg-card rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:scale-105"
                  >
                    <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                      <Video className="w-16 h-16 text-primary/50" />
                    </div>
                    <div className="p-4">
                      <p className="text-sm text-muted-foreground text-center">
                        המלצה מתלמיד #{index}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-sm text-muted-foreground mt-6">
                סרטוני ההמלצות יתווספו בקרוב – תלמידים משתפים את החוויה שלהם מהקורס
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-card p-6 rounded-xl shadow-lg">
                <div className="text-4xl mb-4">⭐⭐⭐⭐⭐</div>
                <p className="text-muted-foreground italic">
                  "שינה לי את החיים! סוף סוף אני עצמאית בתוכן שלי"
                </p>
                <p className="font-semibold mt-2">- שרה כ.</p>
              </div>

              <div className="bg-card p-6 rounded-xl shadow-lg">
                <div className="text-4xl mb-4">⭐⭐⭐⭐⭐</div>
                <p className="text-muted-foreground italic">
                  "חסכתי אלפי שקלים וקיבלתי תוצאות טובות יותר"
                </p>
                <p className="font-semibold mt-2">- דוד מ.</p>
              </div>

              <div className="bg-card p-6 rounded-xl shadow-lg">
                <div className="text-4xl mb-4">⭐⭐⭐⭐⭐</div>
                <p className="text-muted-foreground italic">
                  "גל יודעת איך לגרום לכל אחד להרגיש ביטחון"
                </p>
                <p className="font-semibold mt-2">- מיכל ר.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ / Objections Section */}
      <section className="py-20 bg-gradient-to-b from-background to-accent/20">
        <div className="container px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-center mb-12">
              חושב ש... 🤔
            </h2>

            <div className="space-y-6">
              <div className="bg-card p-8 rounded-2xl shadow-lg border-2 border-border hover:border-primary/50 transition-colors">
                <h3 className="text-2xl font-bold mb-4 text-destructive">
                  "אני טכנופוב מוחלט, זה לא בשבילי"
                </h3>
                <p className="text-lg text-muted-foreground">
                  <strong className="text-primary">זהו שלא!</strong> הקורס בנוי בדיוק בשביל אנשים כמוך – ללא ניסיון קודם.
                  גל תראה לך כמה זה <span className="text-secondary font-semibold">פשוט, נגיש ומהנה</span>.
                </p>
              </div>

              <div className="bg-card p-8 rounded-2xl shadow-lg border-2 border-border hover:border-primary/50 transition-colors">
                <h3 className="text-2xl font-bold mb-4 text-destructive">
                  "אין לי זמן לערוך סרטונים"
                </h3>
                <p className="text-lg text-muted-foreground">
                  אחרי הקורס, תערוך סרטון ב-<strong className="text-primary">15 דקות</strong> במקום שעות.
                  והזמן שתחסוך על תיאומים עם ספקים? <span className="text-secondary font-semibold">אין סוף</span>.
                </p>
              </div>

              <div className="bg-card p-8 rounded-2xl shadow-lg border-2 border-border hover:border-primary/50 transition-colors">
                <h3 className="text-2xl font-bold mb-4 text-destructive">
                  "אין לי ציוד מקצועי"
                </h3>
                <p className="text-lg text-muted-foreground">
                  אתה לא צריך! <strong className="text-primary">רק טלפון ורצון</strong>.
                  הקורס מלמד איך להפיק תוכן מקצועי עם מה שיש לך כבר בכיס.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-b from-accent/20 to-primary/10">
        <div className="container px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-8">
              מוכן/ה <span className="bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">לעצור את השריפה</span>?
            </h2>
            
            <div className="bg-card rounded-3xl p-10 shadow-2xl border-2 border-primary/30 mb-8">
              <p className="text-xl mb-6 leading-relaxed">
                אם גם אתה רוצה <strong className="text-destructive">לעצור את השריפה של כסף</strong>,
                <br />
                להרגיש <strong className="text-primary">ביטחון מול מצלמה</strong>,
                <br />
                וליצור <strong className="text-secondary">תוכן שמביא תוצאות אמיתיות</strong> –
              </p>
              
              <LeadForm variant="compact" />
            </div>

            <p className="text-muted-foreground text-lg">
              גל תחזור אליך עם כל הפרטים על המחזור הקרוב 💜
            </p>
          </div>
        </div>
      </section>

      {/* Personal Closing */}
      <section className="py-20 bg-gradient-to-b from-primary/10 to-background">
        <div className="container px-6">
          <div className="max-w-3xl mx-auto text-center">
            <div className="bg-gradient-to-r from-primary/20 to-secondary/20 rounded-3xl p-10 shadow-xl border border-primary/30">
              <p className="text-2xl font-semibold mb-6 leading-relaxed">
                אני מזמינה אותך להצטרף אליי לתהליך <span className="text-primary font-bold">משנה חיים</span>,
                <br />
                שישנה לך את כל מה שאתה חושב על צילום, עריכה ושיווק.
              </p>
              
              <p className="text-xl mb-6 leading-relaxed">
                אתה הולך <strong className="text-secondary">להתאהב בעצמך</strong> מול המצלמה,
                <br />
                להבין כמה אתה מדהים, וכמה ערך יש לך לתת לעולם כבעל עסק.
              </p>

              <p className="text-2xl font-bold mb-8">
                אני מבטיחה לך – <span className="text-primary">זה קל</span>, <span className="text-secondary">זה מרגש</span>,
                <br />
                וזה ישנה לך את העסק לתמיד. ✨
              </p>

              <div className="border-t-2 border-primary/30 pt-8 mt-8">
                <p className="text-3xl font-bold mb-2">גל לוי 💛</p>
                <p className="text-lg text-muted-foreground">
                  יוצרת, במאית, מלווה בעלי עסקים
                  <br />
                  לצילום ועריכה מקצועית מהנייד
                </p>
              </div>
            </div>

            <div className="mt-12">
              <Button variant="cta" size="lg" onClick={scrollToForm} className="text-xl px-12 py-6 h-auto">
                בואו נתחיל את המסע ביחד 🚀
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-muted/30 border-t border-border">
        <div className="container px-6 text-center">
          <p className="text-muted-foreground mb-4">
            עקבו אחרי בסושיאל ותקבלו טיפים, השראה וצחוקים מאחורי הקלעים 🎬
          </p>
          <div className="flex justify-center gap-6 mb-6">
            <a href="#" className="text-primary hover:text-primary-glow transition-colors font-semibold text-lg">
              אינסטגרם
            </a>
            <a href="#" className="text-primary hover:text-primary-glow transition-colors font-semibold text-lg">
              טיקטוק
            </a>
            <a href="#" className="text-primary hover:text-primary-glow transition-colors font-semibold text-lg">
              פייסבוק
            </a>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2025 סודות העריכה - גל לוי. כל הזכויות שמורות.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
