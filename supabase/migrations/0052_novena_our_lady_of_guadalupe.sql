-- Novena to Our Lady of Guadalupe 2026. Feast: 12 December. Nine days before, with no start_date
-- set, means Day 1 falls on 3 December automatically (see novenaStart() in novena-days.ts).
-- repeats_yearly = true, so from 2027 onward the dates move forward by themselves.
-- Saved as 'published' so it is live the moment this migration runs. Safe to run more than once.

insert into public.novenas (slug, title, feast_name, feast_date, start_date, days_count, has_opening, repeats_yearly, intro_md, repeat_prayer_md, repeat_count, common_prayers_md, invitation_md, seo_title, seo_description, status)
values ($cmp$novena-our-lady-of-guadalupe-2026$cmp$, $cmp$Novena to Our Lady of Guadalupe 2026$cmp$, $cmp$Our Lady of Guadalupe$cmp$, '2026-12-12', null, 9, false, true,
  $cmp$**Nine days with the Mother of the Americas**

On **12 December** the Church keeps the feast of Our Lady of Guadalupe. In 1531, on the hill of Tepeyac near Mexico City, Our Lady appeared to a poor and humble convert, Saint Juan Diego, clothed as the woman of the Apocalypse — the sun as her mantle, the moon beneath her feet. She asked for a church to be built where she could show mercy to all her children, and she left her own image, miraculously imprinted, on his cloak. That image is venerated to this day, and her apparition is credited with one of the swiftest, most peaceful conversions of a people to the Catholic faith in history. She is honoured as Patroness of the Americas and Protectress of the Unborn.

Pray with the Catholic My Pride family for nine days, from **3 December to 11 December**, walking through the story of her apparitions to Juan Diego, in preparation for her feast.

**How to pray each day**

1. Begin with the Sign of the Cross.
2. Read the day's Scripture passage and reflection.
3. Pray the day's prayer and add your own intentions.
4. Pray three Hail Marys.
5. Close with the novena prayer, the Memorare and the Sign of the Cross.

Bring your intentions to us on our [Prayer Requests](/prayer-requests) page.$cmp$,
  $cmp$*Hail Mary, full of grace, the Lord is with thee. Blessed art thou among women, and blessed is the fruit of thy womb, Jesus. Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen.*$cmp$,
  3,
  $cmp$**Novena Prayer to Our Lady of Guadalupe**

O Virgin of Guadalupe, Mother of the true God and Mother of the Church, you came to Juan Diego with the face and heart of a mother and asked him, "Am I not here, I who am your Mother?" Hear us as you heard him.

Watch over every family represented in this novena. Protect mothers and unborn children, comfort the sick and those who care for them, strengthen the fearful, and lead the lost home to your Son. Present to Him the intentions we carry today, especially *(mention your intentions)*, and the intentions of the whole Catholic My Pride family.

Help us, as you helped Juan Diego, to trust even when we are small, unseen or disbelieved, and to carry whatever God asks of us with a patient and humble heart. Amen.

**The Memorare**

Remember, O most gracious Virgin Mary, that never was it known that anyone who fled to thy protection, implored thy help, or sought thy intercession, was left unaided. Inspired by this confidence, I fly unto thee, O Virgin of virgins, my Mother. To thee do I come, before thee I stand, sinful and sorrowful. O Mother of the Word Incarnate, despise not my petitions, but in thy mercy hear and answer me. Amen.

*Our Lady of Guadalupe, Mother of the Americas, pray for us.*$cmp$,
  $cmp$🌹 Join us in praying the Novena to Our Lady of Guadalupe with Catholic My Pride. Share this with someone who needs her help today — God bless you!$cmp$,
  $cmp$Novena to Our Lady of Guadalupe 2026: 3 – 11 December$cmp$,
  $cmp$Pray the Novena to Our Lady of Guadalupe with Catholic My Pride from 3 to 11 December 2026, with Scripture, a reflection and a prayer for each of the nine days before her feast on 12 December.$cmp$,
  'published')
on conflict (slug) do nothing;

insert into public.novena_days (novena_id, day, title, prayer_md)
select n.id, d.day, d.title, d.prayer_md
from public.novenas n
cross join (values
  (1, $cmp$The Woman Clothed with the Sun$cmp$, $cmp$**Scripture: Apocalypse 12:1**

> And a great sign appeared in heaven: A woman clothed with the sun, and the moon under her feet, and on her head a crown of twelve stars.

In December 1531, on the hill of Tepeyac, Our Lady appeared to a poor widower named Juan Diego dressed exactly as the woman of the Apocalypse — the sun as her mantle, the moon beneath her feet, and a dark ribbon at her waist marking her as carrying a child, Jesus Christ. She came to a people who needed her, speaking their own language, bearing their own features. As we begin this novena, we ask her to come to us with the same tenderness, however humbly she chooses to come.

**Today's intention:** Openness to hear Our Lady however humbly she comes to us.

**Prayer**

Our Lady of Guadalupe, you did not wait for us to be ready before you came. Come to us now, in whatever we are carrying today, and help us recognise your voice. Amen.$cmp$),
  (2, $cmp$Am I Not Here, Who Am Your Mother?$cmp$, $cmp$**Scripture: John 19:27**

> After that, he saith to the disciple: Behold thy mother. And from that hour, the disciple took her to his own.

When Juan Diego told Our Lady he felt too small and unworthy to carry her message to the bishop, she answered with words Catholics still cling to five centuries later: "Am I not here, I who am your Mother? Are you not in the hollow of my mantle, in the crossing of my arms?" At the foot of the Cross, Jesus gave His own mother to every disciple; at Tepeyac, Our Lady simply reminded Juan Diego of a gift already given.

**Today's intention:** For everyone who feels too small, unworthy or afraid to answer God's call.

**Prayer**

Mother of Guadalupe, when I feel unequal to what is asked of me, remind me that I am in the hollow of your mantle. Give me Juan Diego's courage to go forward anyway. Amen.$cmp$),
  (3, $cmp$A House Where Mercy Is Shown$cmp$, $cmp$**Scripture: Isaiah 66:13**

> As one whom the mother caresseth, so will I comfort you.

Our Lady asked Juan Diego to tell the bishop she wanted a church built on Tepeyac — not for her own sake, but so that in it she could show her love, compassion, help and protection to all who sought her, "for I am your merciful Mother, and the Mother of all who dwell in this land." Every chapel, every home and every heart that welcomes her becomes, in its own way, such a house.

**Today's intention:** That our own homes may be places of mercy and welcome.

**Prayer**

Merciful Mother, make my heart and my home a place where your Son's mercy is shown. Help me to welcome others the way you have always welcomed me. Amen.$cmp$),
  (4, $cmp$Trust Even When Not Believed$cmp$, $cmp$**Scripture: Hebrews 11:1**

> Now faith is the substance of things to be hoped for, the evidence of things that appear not.

Bishop Zumárraga did not believe Juan Diego at first, and asked for a sign before he would act. Juan Diego went back to Our Lady not with pride or discouragement, but simple trust — and she gave him exactly what he needed. How often do we carry a good task, or a true word, that others doubt? Today we ask for his quiet perseverance: to keep returning to her, and to keep trying, even unbelieved.

**Today's intention:** Perseverance for all whose honest efforts go unrecognised or doubted.

**Prayer**

Our Lady of Guadalupe, when I am doubted or disbelieved for doing what is right, give me Juan Diego's patience. Help me to keep trusting you rather than growing bitter. Amen.$cmp$),
  (5, $cmp$Comfort for the Sick and Their Families$cmp$, $cmp$**Scripture: Mark 5:34**

> And he said to her: Daughter, thy faith hath made thee whole; go in peace, and be thou whole of thy disease.

On his way to find a priest for his dying uncle, Juan Bernardino, Juan Diego tried to slip past Tepeyac, ashamed he had kept Our Lady waiting the day before. She met him on the path anyway, told him his uncle was already healed, and asked once more, "Am I not here, I who am your Mother?" Today we bring her every family keeping vigil beside a sick bed, and every household anxious for someone they love.

**Today's intention:** Healing for the sick, and comfort and strength for those who care for them.

**Prayer**

Mother of Guadalupe, you went looking for Juan Diego even as he tried to avoid you. Go looking today for everyone who is sick, frightened or exhausted from caring for another, and bring them your Son's healing. Amen.$cmp$),
  (6, $cmp$Roses in Winter$cmp$, $cmp$**Scripture: Isaiah 35:1**

> The land that was desolate and impassable shall be glad, and the wilderness shall rejoice, and shall flourish like the lily.

Our Lady sent Juan Diego up the rocky, frost-covered hill of Tepeyac, where normally only thorns and cactus grew, and there he found Castilian roses blooming out of season — the sign she had promised him. God still sometimes asks the unlikely of us, and still provides exactly what is needed to carry it out. Today we ask her for roses in our own winters: for whatever in our lives feels barren, cold or without hope right now.

**Today's intention:** Hope for anyone facing a season that feels barren or without hope.

**Prayer**

Our Lady of the roses, you made flowers bloom where only thorns grew. Make something beautiful grow, too, in whatever feels frozen or hopeless in my life. Amen.$cmp$),
  (7, $cmp$The Image That Still Speaks$cmp$, $cmp$**Scripture: Wisdom 7:26**

> For she is the brightness of eternal light, and the unspotted mirror of God's majesty, and the image of his goodness.

When Juan Diego opened his cloak before the bishop, the roses fell to the floor, and on the coarse cactus-fibre cloth appeared the image of Our Lady exactly as she had looked on the hillside — an image still venerated today, after nearly five centuries. For a people who could not read, her image preached a wordless Gospel: her downcast eyes show humility, her folded hands show prayer, the sash at her waist shows the Son she carried. Today we ask her to help us recognise God's presence in the ordinary, unlikely things of our own lives.

**Today's intention:** Eyes to recognise God's presence in the ordinary and the unexpected.

**Prayer**

Virgin of Guadalupe, your image still speaks without a single word. Help me to notice God's quiet signs today, even in the most ordinary moments. Amen.$cmp$),
  (8, $cmp$Mother of the Unborn$cmp$, $cmp$**Scripture: Luke 1:41-42**

> The infant leaped in her womb... And she cried out with a loud voice, and said: Blessed art thou among women, and blessed is the fruit of thy womb.

Our Lady appeared at Tepeyac carrying Christ in her womb, and the Church honours her as patroness and protectress of the unborn and of every expectant mother. In a world where so many mothers and children face fear, poverty or pressure, she stands as a mother who trusted life completely. Today we entrust to her every frightened mother, every child not yet born, and every family discerning how to welcome life.

**Today's intention:** Protection and courage for mothers and children, born and unborn.

**Prayer**

Mother of the unborn, you carried life within you even into danger and uncertainty. Protect every mother and child who needs your courage today. Amen.$cmp$),
  (9, $cmp$Patroness of the Americas, Star of the New Evangelisation$cmp$, $cmp$**Scripture: Matthew 28:19-20**

> Going therefore, teach ye all nations... and behold I am with you all days, even to the consummation of the world.

Within a few years of her apparition at Tepeyac, millions across Mexico and beyond came to the Catholic faith — one of the swiftest, most peaceful conversions of a people in history. Our Lady is honoured for this as Patroness of the Americas and Star of the New Evangelisation. She came not with arguments but with tenderness, speaking Juan Diego's own language and wearing his own features. On the eve of her feast, we ask her to teach us that same gentle, patient way of bringing her Son to others.

**Today's intention:** For the spread of the Gospel, and for all who do not yet know Christ.

**Prayer**

Star of the New Evangelisation, you brought a whole people to your Son without a single argument, only tenderness. Teach Catholic My Pride, and all of us who pray this novena, to bring others to Jesus the same gentle way. Our Lady of Guadalupe, pray for us. Amen.$cmp$)
) as d(day, title, prayer_md)
where n.slug = $cmp$novena-our-lady-of-guadalupe-2026$cmp$
on conflict (novena_id, day) do nothing;
