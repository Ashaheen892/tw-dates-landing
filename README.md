# مجموعة التمور

صفحتا هبوط لمتاجر التمور. القصيم تعرض الأصناف وجدول الفرز ورحلة التمرة ومنشئ الصندوق، والموسم تبدأ بتقويم الحصاد وثلاثة أصناف ثم الصندوق وخصم الكميات.

المستودع: https://github.com/Ashaheen892/tw-dates-landing

سلة تطلب قالبين على الأقل لمجموعة صفحات الهبوط. التاجر يختار القالب من قنوات البيع ثم صفحات الهبوط، ويعدّل النصوص والصور من لوحة التحكم. في صفحة منتج تفتح أزرار الشراء الشراء السريع، وفي صفحة العروض تتبع رابط الزر.

## القصيم — `templates/qassim.json`

1. واجهة النخلة (`palm-hero`)
2. أختام الريل (`seal-reels`)
3. رفّ الأصناف (`variety-shelf`)
4. جدول الفرز (`grade-table`)
5. من النخلة إلى الصندوق (`harvest-path`)
6. ركّب صندوقك (`box-builder`)
7. آراء المجلس (`majlis-notes`)
8. خصم الكميات (`bulk-tiers`)
9. أسئلة التمر (`date-faq`)
10. أرقام المزرعة (إحصائيات) (`palm-tally`)
11. أختام المزارع (ماركات) (`farm-seals`)
12. شركاء السوق (شركاء النجاح) (`souq-partners`)
13. اطلب بالهاتف (تواصل سريع) (`palm-contact`)
14. ختم الموسم (`harvest-seal`)

## الموسم — `templates/mawsim.json`

1. واجهة الموسم (`season-hero`)
2. ركّب صندوقك (`box-builder`)
3. أرقام المزرعة (إحصائيات) (`palm-tally`)
4. خصم الكميات (`bulk-tiers`)
5. رفّ الأصناف (`variety-shelf`)
6. آراء المجلس (`majlis-notes`)
7. أختام الريل (`seal-reels`)
8. من النخلة إلى الصندوق (`harvest-path`)
9. جدول الفرز (`grade-table`)
10. أختام المزارع (ماركات) (`farm-seals`)
11. أسئلة التمر (`date-faq`)
12. شركاء السوق (شركاء النجاح) (`souq-partners`)
13. اطلب بالهاتف (تواصل سريع) (`palm-contact`)
14. ختم الموسم (`harvest-seal`)

## التشغيل

```bash
pnpm install
pnpm dev      # معاينة محلية
pnpm build    # يبني dist ويحدّث twilight-bundle.json
pnpm audit:salla
```

الإعدادات الافتراضية والقوالب تُكتب من `scripts/build-manifest.mjs` (والدوال المشتركة في `scripts/kit.mjs`). عدّل النصوص هناك ثم شغّل `pnpm build`.
