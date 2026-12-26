import React, { useState } from 'react';

/* 
  Symptom flash cards
  - Front: symptom name + related icon
  - Back: detailed explanation
  - Covers all symptoms used in Onboarding.jsx
*/

const COLORS = {
  purple: '#7c3aed',
  pink: '#e75480',
  blue: '#5f84d9',
  teal: '#5acfc6',
  orange: '#f59e0b',
  red: '#ef6461',
  gray: '#6b7280',
  green: '#10b981',
  rose: '#fb7185',
  indigo: '#6366f1',
};

const Svg = ({ children }) => (
  <svg
    width="96"
    height="96"
    viewBox="0 0 96 96"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ opacity: 0.72 }}
  >
    {children}
  </svg>
);

const iconStroke = {
  stroke: 'white',
  strokeWidth: 5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

const ICONS = {
  mood: (
    <Svg>
      <path {...iconStroke} d="M25 35c6-12 17-18 29-16 16 3 27 18 24 34-3 16-18 27-34 24-14-3-24-14-25-28" />
      <path {...iconStroke} d="M35 43h.1M60 43h.1" />
      <path {...iconStroke} d="M35 62c8 6 18 6 26 0" />
    </Svg>
  ),

  anxiety: (
    <Svg>
      <path {...iconStroke} d="M22 52c7-15 22-21 36-15 13 5 18 20 11 32" />
      <path {...iconStroke} d="M31 34c5-10 16-15 27-11 10 4 16 13 15 24" />
      <path {...iconStroke} d="M18 70h60" />
      <path {...iconStroke} d="M26 78h44" />
    </Svg>
  ),

  sleep: (
    <Svg>
      <path
        {...iconStroke}
        d="M66 72c-22 5-42-12-42-34 0-10 4-20 11-26-1 24 18 43 43 39-3 10-7 17-12 21z"
      />
    </Svg>
  ),

  period: (
    <Svg>
      <rect {...iconStroke} x="20" y="20" width="56" height="58" rx="8" />
      <path {...iconStroke} d="M20 36h56M34 16v12M62 16v12" />
      <path {...iconStroke} d="M35 51h.1M48 51h.1M61 51h.1M35 64h.1M48 64h.1" />
    </Svg>
  ),

  pain: (
    <Svg>
      <path {...iconStroke} d="M31 22c-8 10-12 22-10 35 2 13 13 23 27 23s25-10 27-23c2-13-2-25-10-35" />
      <path {...iconStroke} d="M39 36c-5 8-7 17-5 26M57 36c5 8 7 17 5 26" />
      <path {...iconStroke} d="M48 18v48" />
    </Svg>
  ),

  bleeding: (
    <Svg>
      <path
        {...iconStroke}
        d="M48 16s22 25 22 43c0 13-10 23-22 23S26 72 26 59c0-18 22-43 22-43z"
      />
    </Svg>
  ),

  body: (
    <Svg>
      <circle {...iconStroke} cx="48" cy="23" r="11" />
      <path {...iconStroke} d="M34 82c2-18 5-31 14-31s12 13 14 31" />
      <path {...iconStroke} d="M23 48c9-8 16-12 25-12s16 4 25 12" />
    </Svg>
  ),

  skin: (
    <Svg>
      <path {...iconStroke} d="M47 16c-18 14-25 31-22 45 3 13 13 22 26 22 14 0 25-11 25-25 0-16-12-29-29-42z" />
      <path {...iconStroke} d="M38 50h.1M52 42h.1M58 60h.1" />
    </Svg>
  ),

  energy: (
    <Svg>
      <path {...iconStroke} d="M51 12 25 52h21l-3 32 28-44H50l1-28z" />
    </Svg>
  ),

  brain: (
    <Svg>
      <path {...iconStroke} d="M36 77c-10 0-18-8-18-18 0-7 4-13 10-16-2-13 8-24 21-24 12 0 22 9 22 21 6 3 10 9 10 17 0 11-9 20-20 20H36z" />
      <path {...iconStroke} d="M43 20v56M31 45h25M50 37h19M50 58h24" />
    </Svg>
  ),

  grief: (
    <Svg>
      <path {...iconStroke} d="M48 78s-28-16-28-39c0-12 9-21 20-21 5 0 9 2 12 6 3-4 7-6 12-6 11 0 20 9 20 21 0 23-36 39-36 39z" />
      <path {...iconStroke} d="M48 34v18M48 64h.1" />
    </Svg>
  ),

  crying: (
    <Svg>
      <circle {...iconStroke} cx="48" cy="45" r="27" />
      <path {...iconStroke} d="M37 38h.1M59 38h.1M38 60c7-6 14-6 21 0" />
      <path {...iconStroke} d="M30 48c-5 7-5 13 0 18 5-5 5-11 0-18z" />
    </Svg>
  ),

  food: (
    <Svg>
      <path {...iconStroke} d="M30 18v60M22 18v22c0 9 16 9 16 0V18" />
      <path {...iconStroke} d="M61 18c9 8 13 18 13 31 0 12-6 22-16 29V18h3z" />
    </Svg>
  ),

  weight: (
    <Svg>
      <path {...iconStroke} d="M28 77h40l-5-44H33l-5 44z" />
      <path {...iconStroke} d="M39 33c0-8 4-14 9-14s9 6 9 14" />
      <path {...iconStroke} d="M48 49v12" />
    </Svg>
  ),

  hair: (
    <Svg>
      <path {...iconStroke} d="M30 78c-6-14-8-29-5-42 3-14 13-23 26-23 14 0 24 11 24 25 0 14-8 25-20 30" />
      <path {...iconStroke} d="M44 28c-5 15-4 32 4 49M58 31c3 13 1 26-6 39" />
    </Svg>
  ),

  pregnancy: (
    <Svg>
      <circle {...iconStroke} cx="42" cy="19" r="9" />
      <path {...iconStroke} d="M39 30c-11 10-15 26-10 40 4 10 13 15 24 12 12-4 18-16 14-30-3-12-13-20-28-22z" />
      <circle {...iconStroke} cx="52" cy="58" r="8" />
    </Svg>
  ),

  family: (
    <Svg>
      <circle {...iconStroke} cx="34" cy="27" r="10" />
      <circle {...iconStroke} cx="63" cy="29" r="9" />
      <path {...iconStroke} d="M19 78c2-18 8-30 20-30s18 12 20 30" />
      <path {...iconStroke} d="M52 78c1-14 6-24 16-24 9 0 14 9 16 24" />
    </Svg>
  ),

  menopause: (
    <Svg>
      <path {...iconStroke} d="M48 16c14 8 23 22 23 38 0 15-10 26-23 26S25 69 25 54c0-16 9-30 23-38z" />
      <path {...iconStroke} d="M36 51c8 7 16 7 24 0M36 35h.1M60 35h.1" />
      <path {...iconStroke} d="M48 16v18" />
    </Svg>
  ),

  heart: (
    <Svg>
      <path {...iconStroke} d="M48 78S20 60 20 38c0-11 8-20 19-20 5 0 10 3 13 8 3-5 8-8 13-8 11 0 19 9 19 20 0 22-36 40-36 40z" />
    </Svg>
  ),

  movement: (
    <Svg>
      <circle {...iconStroke} cx="48" cy="18" r="8" />
      <path {...iconStroke} d="M48 28 34 47l13 8-8 25M52 31l14 18 13 2M45 55l19 25" />
    </Svg>
  ),

  independence: (
    <Svg>
      <path {...iconStroke} d="M48 16v64M32 32h32M28 80h40" />
      <path {...iconStroke} d="M32 32 20 55h24L32 32zM64 32 52 55h24L64 32z" />
    </Svg>
  ),

  default: (
    <Svg>
      <path {...iconStroke} d="M48 14l8 24 25 2-19 15 6 25-20-13-20 13 6-25-19-15 25-2 8-24z" />
    </Svg>
  ),
};

const DETAIL = (category, color, icon, desc) => ({ category, color, icon, desc });

const SYMPTOM_DETAILS = {
  /* Teenagers & Youth */
  'Mood Swings': DETAIL(
    'Mood Symptom',
    COLORS.pink,
    ICONS.mood,
    'Mood swings are sudden emotional shifts where a person may feel happy, sad, irritated, anxious, or overwhelmed within a short time. They can happen during puberty, PMS, PMDD, PCOS, pregnancy, postpartum changes, menopause, stress, or poor sleep. These changes are real and can affect relationships, focus, confidence, and daily routine.'
  ),

  Cramps: DETAIL(
    'Period Symptom',
    COLORS.pink,
    ICONS.pain,
    'Cramps are lower abdominal or pelvic pains that commonly happen before or during periods. They may be mild for some people and very painful for others. Cramps can affect movement, mood, sleep, appetite, concentration, and the ability to do normal daily activities.'
  ),

  'Heavy Bleeding': DETAIL(
    'Cycle Symptom',
    COLORS.red,
    ICONS.bleeding,
    'Heavy bleeding means the period flow feels difficult to manage or heavier than usual. It may involve frequent pad changes, tiredness, dizziness, discomfort, or fear of leakage. Heavy bleeding can affect school, work, confidence, travel, sleep, and energy levels, especially when it happens repeatedly.'
  ),

  'Body Changes': DETAIL(
    'Body Symptom',
    COLORS.purple,
    ICONS.body,
    'Body changes can happen during puberty, pregnancy, postpartum recovery, PCOS, menopause, aging, or lifestyle changes. These changes may include breast development, weight changes, skin changes, hair changes, or body-shape changes. They can also affect confidence, comfort, social life, and emotional wellbeing.'
  ),

  Confusion: DETAIL(
    'Cognitive Symptom',
    COLORS.indigo,
    ICONS.brain,
    'Confusion can feel like not understanding what is happening emotionally or physically. It may happen when periods begin, during hormonal changes, stressful life events, grief, or emotional overload. It can make a person feel unsure, scared, disconnected, or unable to explain their feelings clearly.'
  ),

  'Emotional Sensitivity': DETAIL(
    'Emotional Symptom',
    COLORS.pink,
    ICONS.heart,
    'Emotional sensitivity means feeling affected more deeply than usual by words, situations, memories, or small changes. It can happen during puberty, PMS, pregnancy, postpartum, menopause, grief, or stress. A person may cry easily, feel hurt quickly, or need more reassurance and emotional support.'
  ),

  Anxiety: DETAIL(
    'Mood Symptom',
    COLORS.teal,
    ICONS.anxiety,
    'Anxiety can feel like constant worry, fear, restlessness, overthinking, or a sense that something bad may happen. It may appear during hormonal changes, period-related mood shifts, pregnancy, postpartum, menopause, grief, infertility struggles, or stressful life situations. Anxiety can also affect sleep, appetite, focus, breathing, confidence, and daily peace.'
  ),

  'Low Confidence': DETAIL(
    'Emotional Symptom',
    COLORS.purple,
    ICONS.body,
    'Low confidence can make a person doubt their appearance, abilities, decisions, or worth. It may be linked to body changes, acne, weight changes, relationships, infertility struggles, grief, postpartum identity changes, or aging. Support, reflection, and self-compassion can help rebuild confidence gradually.'
  ),

  Acne: DETAIL(
    'Skin Symptom',
    COLORS.rose,
    ICONS.skin,
    'Acne can appear during puberty, PCOS, stress, periods, pregnancy, or other hormonal changes. It may affect confidence, body image, social comfort, and mood. For many people, acne is not just a skin issue; it can also create emotional stress and self-consciousness.'
  ),

  Fatigue: DETAIL(
    'Physical Symptom',
    COLORS.orange,
    ICONS.energy,
    'Fatigue is more than normal tiredness. It can feel like low physical energy, emotional heaviness, poor motivation, or difficulty completing daily tasks. Fatigue may be connected to periods, pregnancy, postpartum recovery, stress, poor sleep, grief, PCOS, menopause, or long-term emotional strain.'
  ),

  'Anger Before Periods': DETAIL(
    'PMS / PMDD Symptom',
    COLORS.red,
    ICONS.mood,
    'Anger before periods can feel sudden, intense, or difficult to control. It may happen because hormonal changes before menstruation can affect mood regulation and emotional sensitivity. This anger can affect conversations, relationships, self-control, and how a person reacts to small problems.'
  ),

  'Sadness Before Periods': DETAIL(
    'PMS / PMDD Symptom',
    COLORS.blue,
    ICONS.crying,
    'Sadness before periods can feel like crying easily, feeling low, losing interest, or becoming emotionally heavy in the days before menstruation. It may be linked to PMS or PMDD. Tracking when this sadness appears can help identify whether it follows a cycle pattern.'
  ),

  'Crying Spells': DETAIL(
    'Emotional Symptom',
    COLORS.blue,
    ICONS.crying,
    'Crying spells are repeated moments of crying that may happen suddenly or feel hard to stop. They can be connected to PMS, pregnancy, postpartum changes, grief, stress, anxiety, or emotional exhaustion. Crying does not mean weakness; it can be the body’s way of releasing emotional pressure.'
  ),

  Irritability: DETAIL(
    'Mood Symptom',
    COLORS.red,
    ICONS.mood,
    'Irritability means feeling easily annoyed, impatient, or upset by things that normally feel manageable. It can happen before periods, during stress, lack of sleep, pregnancy, postpartum changes, menopause, or emotional overload. It may affect communication, patience, and relationships.'
  ),

  'Mood Crashes': DETAIL(
    'Mood Symptom',
    COLORS.pink,
    ICONS.cloud,
    'Mood crashes are sudden drops in emotional state where a person may feel low, empty, tired, or emotionally heavy. They may happen with PMS, PMDD, menopause, stress, grief, or exhaustion. Mood crashes can feel confusing because they may appear quickly and strongly.'
  ),

  'Feeling Out of Control': DETAIL(
    'Emotional Symptom',
    COLORS.red,
    ICONS.anxiety,
    'Feeling out of control can happen when emotions feel stronger than the person’s ability to manage them. This may happen during PMDD, intense stress, grief, anxiety, postpartum changes, or major hormonal shifts. The feeling can be frightening, but naming it and seeking support can help reduce the intensity.'
  ),

  'Low Energy': DETAIL(
    'Physical Symptom',
    COLORS.orange,
    ICONS.energy,
    'Low energy can make daily work, studying, social interaction, and self-care feel harder than usual. It may happen because of hormonal changes, pain, stress, poor sleep, emotional overload, or lifestyle changes. Low energy can also affect mood, patience, focus, and motivation.'
  ),

  'Sleep Issues': DETAIL(
    'Lifestyle Symptom',
    COLORS.blue,
    ICONS.sleep,
    'Sleep issues may include difficulty falling asleep, waking up often, restless sleep, or feeling tired even after sleeping. Hormonal changes, stress, anxiety, night sweats, pregnancy discomfort, postpartum responsibilities, or grief can all disturb sleep. Poor sleep can also worsen mood swings, irritability, focus, and energy levels.'
  ),

  'Food Cravings': DETAIL(
    'Appetite Symptom',
    COLORS.orange,
    ICONS.food,
    'Food cravings are strong urges to eat specific foods, often sweet, salty, or carbohydrate-rich foods. They can happen before periods, during pregnancy, stress, poor sleep, or hormonal changes. Cravings may also be linked with mood changes, low energy, or emotional comfort-seeking.'
  ),

  /* Adults & reproductive age */
  'Irregular Periods': DETAIL(
    'Cycle Symptom',
    COLORS.red,
    ICONS.period,
    'Irregular periods happen when the menstrual cycle does not follow a predictable pattern. Periods may come early, late, be skipped, or vary in flow. This can happen with puberty, stress, PCOS, thyroid issues, pregnancy-related changes, perimenopause, or lifestyle changes.'
  ),

  'Missed Periods': DETAIL(
    'Cycle Symptom',
    COLORS.red,
    ICONS.period,
    'Missed periods mean a period does not arrive when expected. This can happen because of stress, PCOS, sudden weight changes, pregnancy, excessive exercise, hormonal imbalance, or perimenopause. Missing periods repeatedly can create anxiety and uncertainty, so tracking them can be helpful.'
  ),

  'Weight Gain': DETAIL(
    'Physical Symptom',
    COLORS.blue,
    ICONS.weight,
    'Weight gain can happen during puberty, PCOS, pregnancy, postpartum recovery, stress, menopause, or lifestyle changes. It may affect body shape, confidence, clothing comfort, energy, and emotional wellbeing. Weight changes are not only about food; hormones, sleep, genetics, age, stress, and activity can also play a role.'
  ),

  'Hair Thinning': DETAIL(
    'Hair Symptom',
    COLORS.purple,
    ICONS.hair,
    'Hair thinning can feel upsetting because it affects appearance, confidence, and self-image. It may be linked to hormonal imbalance, PCOS, stress, postpartum recovery, thyroid issues, menopause, nutrition, or genetics. Hair changes can also create emotional stress and worry.'
  ),

  'Excess Facial Hair': DETAIL(
    'Hormonal Symptom',
    COLORS.purple,
    ICONS.hair,
    'Excess facial hair can appear on the upper lip, chin, jawline, or cheeks. It may be linked with PCOS or hormonal imbalance. This symptom can affect confidence, social comfort, and body image, even when it is medically common.'
  ),

  'Sugar Cravings': DETAIL(
    'Appetite Symptom',
    COLORS.orange,
    ICONS.food,
    'Sugar cravings are strong urges for sweet foods or drinks. They may happen before periods, during stress, poor sleep, PCOS-related insulin changes, or emotional exhaustion. Cravings can sometimes be connected to low mood, low energy, or the need for quick comfort.'
  ),

  'Severe Cramps': DETAIL(
    'Period Symptom',
    COLORS.pink,
    ICONS.pain,
    'Severe cramps can cause strong lower abdominal, pelvic, back, or thigh pain before or during periods. The pain may interfere with school, work, sleep, appetite, and emotional balance. If cramps are extremely painful, suddenly worsen, or stop daily activities, it may be helpful to discuss them with a healthcare professional.'
  ),

  'Back Pain': DETAIL(
    'Physical Symptom',
    COLORS.blue,
    ICONS.pain,
    'Back pain may appear before or during periods, during pregnancy, postpartum recovery, stress, or aging. It can affect sleep, movement, mood, and daily comfort. When back pain comes with periods, it may be linked to uterine contractions, cramps, or pelvic discomfort.'
  ),

  Bloating: DETAIL(
    'Digestive / Cycle Symptom',
    COLORS.teal,
    ICONS.body,
    'Bloating is a feeling of fullness, tightness, or swelling in the abdomen. It can happen before periods, during hormonal changes, stress, digestion changes, or pregnancy. Bloating can affect comfort, clothing fit, body image, and mood.'
  ),

  Headache: DETAIL(
    'Physical Symptom',
    COLORS.indigo,
    ICONS.brain,
    'Headaches may happen around periods, stress, poor sleep, dehydration, pregnancy, menopause, or emotional strain. They can affect focus, mood, productivity, and patience. Some people notice headaches following a clear hormonal or stress-related pattern.'
  ),

  Nausea: DETAIL(
    'Physical Symptom',
    COLORS.green,
    ICONS.body,
    'Nausea is the feeling of wanting to vomit or feeling uneasy in the stomach. It can happen during periods, pregnancy, stress, anxiety, pain, or hormonal changes. Nausea can reduce appetite, energy, comfort, and ability to concentrate.'
  ),

  Dizziness: DETAIL(
    'Physical Symptom',
    COLORS.indigo,
    ICONS.anxiety,
    'Dizziness can feel like light-headedness, imbalance, or weakness. It may happen with heavy bleeding, low energy, stress, poor sleep, dehydration, anxiety, or physical exhaustion. If dizziness is frequent or severe, it should not be ignored.'
  ),

  'Difficulty Doing Daily Work': DETAIL(
    'Functional Impact',
    COLORS.gray,
    ICONS.movement,
    'Difficulty doing daily work means symptoms are affecting school, college, job, household tasks, or self-care. Pain, heavy bleeding, fatigue, anxiety, sadness, poor sleep, or emotional overload can make normal tasks feel harder. This is important because wellness is not only about symptoms, but how much they disturb daily life.'
  ),

  Sadness: DETAIL(
    'Emotional Symptom',
    COLORS.blue,
    ICONS.crying,
    'Sadness can feel like emotional heaviness, low motivation, crying, tiredness, or loss of interest. It may appear during PMS, postpartum changes, infertility struggles, pregnancy loss, menopause, loneliness, or grief. If sadness feels intense or continues for a long time, support from a trusted person or professional can help.'
  ),

  'Family Pressure': DETAIL(
    'Social Stress Symptom',
    COLORS.purple,
    ICONS.family,
    'Family pressure can create stress, guilt, anxiety, anger, or sadness. It may be related to studies, marriage, fertility, pregnancy, parenting, caregiving, or life choices. Constant pressure can affect self-worth, sleep, mood, and decision-making.'
  ),

  Hopelessness: DETAIL(
    'Emotional Symptom',
    COLORS.gray,
    ICONS.grief,
    'Hopelessness is the feeling that things may not improve or that there is no way forward. It may appear during grief, infertility struggles, depression, burnout, relationship stress, or major life changes. This feeling deserves care and support, especially if it becomes intense or frequent.'
  ),

  Overthinking: DETAIL(
    'Cognitive Symptom',
    COLORS.indigo,
    ICONS.brain,
    'Overthinking means repeatedly thinking about the same worry, mistake, future problem, or emotional situation. It can make the mind feel tired and restless. Overthinking may increase anxiety, disturb sleep, reduce focus, and make decisions feel harder.'
  ),

  'Emotional Exhaustion': DETAIL(
    'Emotional Symptom',
    COLORS.gray,
    ICONS.energy,
    'Emotional exhaustion happens when a person feels mentally and emotionally drained from stress, caregiving, grief, conflict, pressure, or long-term worry. It can make even small tasks feel heavy. It may also reduce patience, motivation, emotional availability, and self-care.'
  ),

  'Jealousy or Comparison': DETAIL(
    'Emotional Symptom',
    COLORS.purple,
    ICONS.body,
    'Jealousy or comparison can appear when someone compares their body, relationships, fertility journey, career, motherhood, or lifestyle with others. It can create sadness, guilt, shame, or low self-worth. These feelings are common but can become painful when they happen often.'
  ),

  'Low Self-Worth': DETAIL(
    'Emotional Symptom',
    COLORS.purple,
    ICONS.heart,
    'Low self-worth means feeling not good enough, not valued, or not deserving of care. It may happen after rejection, infertility struggles, body changes, grief, relationship stress, or long-term criticism. It can affect confidence, boundaries, decisions, and emotional wellbeing.'
  ),

  Stress: DETAIL(
    'Stress Symptom',
    COLORS.orange,
    ICONS.anxiety,
    'Stress is the body and mind’s response to pressure. It can come from studies, work, family, relationships, health concerns, fertility, caregiving, or major life changes. Stress may affect sleep, appetite, mood, periods, digestion, focus, and energy.'
  ),

  'Morning Sickness': DETAIL(
    'Pregnancy Symptom',
    COLORS.green,
    ICONS.pregnancy,
    'Morning sickness includes nausea or vomiting during pregnancy, though it can happen at any time of the day. It can affect appetite, energy, routine, mood, and comfort. Feeling physically unwell for long periods can also increase emotional sensitivity and stress.'
  ),

  'Mood Changes': DETAIL(
    'Mood Symptom',
    COLORS.pink,
    ICONS.mood,
    'Mood changes can include feeling more emotional, sensitive, irritated, anxious, or low than usual. They can happen during puberty, PMS, pregnancy, postpartum changes, menopause, grief, or stressful life phases. Mood changes may also be affected by sleep, pain, hormones, and support systems.'
  ),

  Fear: DETAIL(
    'Emotional Symptom',
    COLORS.red,
    ICONS.anxiety,
    'Fear can appear as worry about safety, health, pregnancy, childbirth, loss, aging, independence, or the future. It may create tension, sleep problems, avoidance, or overthinking. Fear becomes easier to manage when it is named, understood, and supported.'
  ),

  'Body Image Concerns': DETAIL(
    'Self-Image Symptom',
    COLORS.purple,
    ICONS.body,
    'Body image concerns can make someone feel uncomfortable, insecure, or disconnected from their own body. These feelings may become stronger during puberty, pregnancy, postpartum recovery, PCOS, menopause, acne, weight changes, or aging. It is not only about appearance; it can also affect confidence, relationships, social life, and emotional wellbeing.'
  ),

  Grief: DETAIL(
    'Emotional Symptom',
    COLORS.gray,
    ICONS.grief,
    'Grief is a deep emotional response to loss. It may happen after miscarriage, stillbirth, losing a child, losing a partner, losing a parent, or experiencing a major life change. Grief can affect sleep, appetite, energy, focus, memory, and the ability to feel connected to daily life.'
  ),

  Shock: DETAIL(
    'Trauma Response',
    COLORS.gray,
    ICONS.grief,
    'Shock can happen after sudden loss, trauma, bad news, miscarriage, stillbirth, or a major life event. A person may feel numb, frozen, confused, detached, or unable to fully process what happened. Shock is the mind and body trying to protect itself during overwhelming moments.'
  ),

  Guilt: DETAIL(
    'Emotional Symptom',
    COLORS.purple,
    ICONS.heart,
    'Guilt can appear after pregnancy loss, relationship conflict, parenting stress, caregiving, or grief. It may involve repeatedly blaming oneself or wondering what could have been done differently. Guilt can be emotionally heavy, even when the situation was not the person’s fault.'
  ),

  'Crying Often': DETAIL(
    'Emotional Symptom',
    COLORS.blue,
    ICONS.crying,
    'Crying often may happen during grief, pregnancy, postpartum changes, PMS, depression, anxiety, stress, or emotional exhaustion. It can be a sign that feelings are overflowing and need support. Frequent crying can also affect energy, sleep, and daily routine.'
  ),

  Loneliness: DETAIL(
    'Emotional Symptom',
    COLORS.purple,
    ICONS.family,
    'Loneliness can happen even when people are physically around. It may appear during postpartum life, relationship stress, empty nest changes, aging, widowhood, infertility struggles, or lack of emotional support. Loneliness can affect mood, sleep, motivation, and the feeling of being understood.'
  ),

  'Emotional Numbness': DETAIL(
    'Emotional Symptom',
    COLORS.gray,
    ICONS.grief,
    'Emotional numbness means feeling disconnected from emotions or unable to feel fully. It can happen after shock, grief, trauma, depression, burnout, or emotional overload. Numbness can feel confusing because a person may know something is painful but not feel it in the expected way.'
  ),

  Anger: DETAIL(
    'Mood Symptom',
    COLORS.red,
    ICONS.mood,
    'Anger can appear when someone feels hurt, unsupported, overwhelmed, ignored, pressured, or exhausted. It may also become stronger during PMS, PMDD, postpartum changes, menopause, grief, or stress. Anger is an emotion that often points to pain, boundaries, or unmet needs.'
  ),

  'Loss of Interest': DETAIL(
    'Emotional Symptom',
    COLORS.gray,
    ICONS.energy,
    'Loss of interest means things that once felt enjoyable now feel dull, tiring, or meaningless. It can happen during sadness, grief, postpartum depression, burnout, loneliness, or major life stress. It may affect hobbies, relationships, studies, work, and self-care.'
  ),

  'Deep Sadness': DETAIL(
    'Emotional Symptom',
    COLORS.blue,
    ICONS.crying,
    'Deep sadness is an intense emotional heaviness that may feel hard to move through. It can happen after loss, pregnancy loss, widowhood, loneliness, depression, family stress, or major life changes. When sadness feels overwhelming or long-lasting, support from trusted people or professionals is important.'
  ),

  'Low Mood': DETAIL(
    'Mood Symptom',
    COLORS.blue,
    ICONS.crying,
    'Low mood can feel like emotional heaviness, lack of interest, tiredness, or reduced motivation. It may happen with PMS, postpartum changes, menopause, stress, grief, poor sleep, or loneliness. Low mood can affect daily routine, relationships, appetite, and self-care.'
  ),

  'Baby Blues': DETAIL(
    'Postpartum Symptom',
    COLORS.teal,
    ICONS.pregnancy,
    'Baby blues are emotional changes that can happen soon after childbirth. A person may feel tearful, overwhelmed, sensitive, anxious, or tired. These feelings are often linked to hormonal shifts, sleep deprivation, physical recovery, and the sudden responsibility of caring for a newborn.'
  ),

  Exhaustion: DETAIL(
    'Physical & Emotional Symptom',
    COLORS.orange,
    ICONS.energy,
    'Exhaustion is a deeper level of tiredness that affects both body and mind. It may come from postpartum recovery, caregiving, poor sleep, stress, grief, heavy periods, pregnancy, or emotional overload. Exhaustion can reduce patience, motivation, focus, and emotional balance.'
  ),

  'Sleep Deprivation': DETAIL(
    'Lifestyle Symptom',
    COLORS.blue,
    ICONS.sleep,
    'Sleep deprivation happens when a person does not get enough rest for the body and mind to recover. It is common during postpartum life, stress, caregiving, menopause, grief, or anxiety. Lack of sleep can worsen mood swings, crying, irritability, memory, and energy.'
  ),

  'Feeling Overwhelmed': DETAIL(
    'Emotional Symptom',
    COLORS.orange,
    ICONS.anxiety,
    'Feeling overwhelmed means there is too much to handle emotionally, mentally, or physically. It can happen during studies, work, motherhood, caregiving, family stress, pregnancy, postpartum, grief, or health problems. The mind may feel crowded and small tasks may feel too difficult.'
  ),

  'Difficulty Bonding': DETAIL(
    'Postpartum Symptom',
    COLORS.teal,
    ICONS.pregnancy,
    'Difficulty bonding can happen when a new parent does not immediately feel emotionally connected to the baby. This can be linked to exhaustion, postpartum depression, anxiety, pain, trauma, or pressure to feel happy. It does not mean the person is a bad parent; support and time can help.'
  ),

  /* Middle age & menopause */
  'Hot Flashes': DETAIL(
    'Menopause Symptom',
    COLORS.red,
    ICONS.menopause,
    'Hot flashes are sudden waves of heat that may cause sweating, flushing, discomfort, or a racing feeling. They are common during perimenopause and menopause, but the intensity can vary from person to person. Hot flashes can also disturb sleep, increase tiredness, and affect mood during the day.'
  ),

  'Night Sweats': DETAIL(
    'Menopause Symptom',
    COLORS.blue,
    ICONS.bleeding,
    'Night sweats are episodes of sweating during sleep that may wake a person up or make sleep feel disturbed. They are often linked with hormonal changes during perimenopause and menopause. Repeated night sweats can lead to tiredness, irritability, low energy, and difficulty concentrating the next day.'
  ),

  'Brain Fog': DETAIL(
    'Cognitive Symptom',
    COLORS.pink,
    ICONS.brain,
    'Brain fog can make thinking feel slow, unclear, or scattered. It may become harder to focus, remember small things, complete tasks, or make decisions. It is commonly experienced during stress, poor sleep, pregnancy, postpartum recovery, menopause, grief, or emotional exhaustion.'
  ),

  Forgetfulness: DETAIL(
    'Cognitive Symptom',
    COLORS.indigo,
    ICONS.brain,
    'Forgetfulness may involve misplacing things, forgetting words, missing tasks, or struggling to remember details. It can be connected to stress, poor sleep, menopause, pregnancy, postpartum recovery, grief, or emotional overload. Forgetfulness can also increase frustration and self-doubt.'
  ),

  'Low Motivation': DETAIL(
    'Emotional Symptom',
    COLORS.orange,
    ICONS.energy,
    'Low motivation means feeling unable to start or continue tasks, even when they are important. It can happen during low mood, grief, burnout, menopause, loneliness, poor sleep, or emotional exhaustion. It may make daily responsibilities feel heavier than usual.'
  ),

  'Joint Pain': DETAIL(
    'Physical Symptom',
    COLORS.blue,
    ICONS.movement,
    'Joint pain can feel like stiffness, aching, or discomfort in knees, hands, hips, shoulders, or other joints. It may become more noticeable with aging, menopause, inflammation, stress, or reduced activity. Pain can affect sleep, movement, mood, and independence.'
  ),

  'Heart Palpitations': DETAIL(
    'Physical Symptom',
    COLORS.red,
    ICONS.heart,
    'Heart palpitations feel like the heart is racing, skipping, fluttering, or beating strongly. They can happen with anxiety, stress, hormonal changes, menopause, poor sleep, or caffeine. Because palpitations can feel frightening, repeated or severe symptoms should be discussed with a healthcare professional.'
  ),

  'Weight Changes': DETAIL(
    'Physical Symptom',
    COLORS.blue,
    ICONS.weight,
    'Weight changes may include weight gain, weight loss, or changes in body shape. They can happen during puberty, PCOS, pregnancy, postpartum recovery, stress, aging, or menopause. These changes can affect clothing comfort, confidence, energy, and emotional wellbeing.'
  ),

  'Low Libido': DETAIL(
    'Physical & Emotional Symptom',
    COLORS.blue,
    ICONS.heart,
    'Low libido means reduced interest in intimacy or sexual connection. It can happen due to hormonal changes, stress, tiredness, relationship strain, body image concerns, postpartum recovery, menopause, pain during sex, or emotional overload. It is not a personal failure and can be connected to both physical and emotional wellbeing.'
  ),

  'Vaginal Dryness': DETAIL(
    'Physical Symptom',
    COLORS.pink,
    ICONS.bleeding,
    'Vaginal dryness can cause discomfort, irritation, itching, or pain during intimacy. It may happen during breastfeeding, postpartum recovery, perimenopause, menopause, stress, or hormonal changes. This symptom can also affect confidence, relationships, and emotional comfort.'
  ),

  'Painful Sex': DETAIL(
    'Physical & Emotional Symptom',
    COLORS.pink,
    ICONS.heart,
    'Painful sex can involve discomfort, burning, pressure, or pain during or after intimacy. It may be linked to vaginal dryness, infections, pelvic pain, postpartum recovery, menopause, anxiety, trauma, or relationship stress. It can affect emotional closeness, confidence, and sexual wellbeing.'
  ),

  'Urinary Frequency': DETAIL(
    'Urinary Symptom',
    COLORS.teal,
    ICONS.bleeding,
    'Urinary frequency means needing to urinate more often than usual. It may happen during pregnancy, urinary irritation, menopause, anxiety, or pelvic floor changes. When frequent urination disrupts sleep, comfort, or daily routine, it can also affect mood and energy.'
  ),

  'Period Changes': DETAIL(
    'Cycle Symptom',
    COLORS.red,
    ICONS.period,
    'Period changes may include irregular periods, missed periods, heavier flow, lighter flow, spotting, or unpredictable timing. These changes can happen during puberty, stress, PCOS, pregnancy-related changes, perimenopause, or menopause. Tracking these changes can help a person understand patterns in mood, energy, pain, and overall wellness.'
  ),

  'Loss of Purpose': DETAIL(
    'Emotional Symptom',
    COLORS.purple,
    ICONS.grief,
    'Loss of purpose can happen during empty nest changes, retirement, widowhood, aging, grief, or major life transitions. A person may wonder what their role is now or feel disconnected from identity. This feeling can affect motivation, mood, confidence, and daily structure.'
  ),

  'Feeling Unwanted': DETAIL(
    'Emotional Symptom',
    COLORS.purple,
    ICONS.heart,
    'Feeling unwanted can happen when someone feels ignored, left behind, unsupported, or emotionally distant from loved ones. It may appear during relationship stress, empty nest changes, family conflict, aging, or grief. This feeling can deeply affect self-worth and emotional safety.'
  ),

  'Emotional Emptiness': DETAIL(
    'Emotional Symptom',
    COLORS.gray,
    ICONS.grief,
    'Emotional emptiness can feel like numbness, lack of purpose, or a hollow feeling inside. It may happen after children leave home, after loss, during loneliness, depression, burnout, or major life transitions. It can make daily life feel disconnected or meaningless.'
  ),

  'Feeling Unsupported': DETAIL(
    'Relationship Stress Symptom',
    COLORS.purple,
    ICONS.family,
    'Feeling unsupported means feeling alone with responsibilities, emotions, or problems. It can happen in family stress, marriage issues, caregiving, pregnancy, postpartum, menopause, or grief. Lack of support can increase stress, resentment, sadness, and emotional exhaustion.'
  ),

  /* Old age */
  Isolation: DETAIL(
    'Social Symptom',
    COLORS.gray,
    ICONS.family,
    'Isolation means having little emotional or social connection with others. It can happen after widowhood, aging, illness, mobility loss, retirement, or family distance. Isolation can affect mood, memory, sleep, confidence, and overall emotional health.'
  ),

  'Lifestyle Change': DETAIL(
    'Life Transition Symptom',
    COLORS.indigo,
    ICONS.period,
    'Lifestyle change may include changes in home, routine, independence, family role, health, finances, or social life. Such changes can be emotionally difficult because they disturb familiar patterns. They may bring stress, grief, fear, loneliness, or uncertainty.'
  ),

  'Loss of Appetite': DETAIL(
    'Appetite Symptom',
    COLORS.orange,
    ICONS.food,
    'Loss of appetite means reduced interest in eating or feeling full quickly. It can happen during grief, sadness, illness, stress, aging, or emotional numbness. When appetite drops, energy, mood, sleep, and physical strength may also be affected.'
  ),

  'Emotional Dependence': DETAIL(
    'Emotional Symptom',
    COLORS.purple,
    ICONS.heart,
    'Emotional dependence can happen when a person strongly relies on someone else for comfort, safety, or decision-making. It may become more noticeable after spousal loss, aging, illness, or fear of being alone. It can create anxiety when support is unavailable.'
  ),

  Helplessness: DETAIL(
    'Emotional Symptom',
    COLORS.gray,
    ICONS.independence,
    'Helplessness is the feeling of not being able to manage situations, decisions, or daily life independently. It can happen during illness, aging, loss of independence, grief, or emotional exhaustion. This feeling can affect confidence, motivation, and hope.'
  ),

  Frustration: DETAIL(
    'Mood Symptom',
    COLORS.red,
    ICONS.mood,
    'Frustration can happen when the body, mind, people, or situations do not respond the way a person wants. It may appear during pain, aging, health problems, relationship stress, caregiving, or loss of independence. Frustration can also hide sadness, fear, or helplessness underneath.'
  ),

  'Fear of Burdening Others': DETAIL(
    'Aging / Independence Symptom',
    COLORS.gray,
    ICONS.independence,
    'Fear of burdening others can happen when a person needs help but worries they are troubling family or caregivers. It may appear during aging, illness, disability, or loss of independence. This fear can lead to silence, isolation, guilt, and reluctance to ask for support.'
  ),

  'Body Pain': DETAIL(
    'Physical Symptom',
    COLORS.blue,
    ICONS.pain,
    'Body pain can include aches, stiffness, soreness, or discomfort in different parts of the body. It may be linked to periods, pregnancy, aging, illness, stress, poor sleep, menopause, or reduced movement. Ongoing pain can affect mood, energy, sleep, and independence.'
  ),

  'Reduced Mobility': DETAIL(
    'Physical Symptom',
    COLORS.indigo,
    ICONS.movement,
    'Reduced mobility means movement becomes harder than before. It may involve difficulty walking, climbing stairs, bending, standing for long periods, or doing daily tasks. Reduced mobility can affect independence, confidence, social life, and emotional wellbeing.'
  ),

  'Feeling Dependent': DETAIL(
    'Aging / Independence Symptom',
    COLORS.gray,
    ICONS.independence,
    'Feeling dependent can happen when a person needs help with daily tasks, health needs, transport, finances, or emotional support. It may create sadness, frustration, embarrassment, or fear of losing control. This feeling is common during aging, illness, or major health changes.'
  ),
};

const getSymptomDetail = (symptom) => {
  return (
    SYMPTOM_DETAILS[symptom] || {
      category: 'Wellness Symptom',
      color: COLORS.purple,
      icon: ICONS.default,
      desc: `${symptom} can affect emotional wellness, daily routine, confidence, energy, and mental health. You can track it, reflect on it, and notice how it changes over time.`,
    }
  );
};

const SymptomCards = ({ symptoms = [] }) => {
  const [activeSymptom, setActiveSymptom] = useState(null);

  if (!symptoms || symptoms.length === 0) return null;

  return (
    <section style={{ marginTop: '28px', marginBottom: '32px' }}>
      <h2
        style={{
          color: '#b00068',
          fontSize: '32px',
          fontWeight: '900',
          textAlign: 'center',
          marginBottom: '8px',
        }}
      >
        Understanding Your Symptoms
      </h2>

      <p
        style={{
          textAlign: 'center',
          color: '#6d28d9',
          fontSize: '16px',
          marginBottom: '26px',
        }}
      >
        Tap a card to learn how each symptom may affect your body, mood, and daily life.
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(245px, 1fr))',
          gap: '22px',
        }}
      >
        {symptoms.map((symptom) => {
          const detail = getSymptomDetail(symptom);
          const isActive = activeSymptom === symptom;

          return (
            <div
              key={symptom}
              onClick={() => setActiveSymptom(isActive ? null : symptom)}
              style={{
                position: 'relative',
                minHeight: isActive ? '430px' : '310px',
                borderRadius: '18px',
                overflow: 'hidden',
                cursor: 'pointer',
                background: detail.color,
                transition: 'all 0.3s ease',
                boxShadow: isActive
                  ? '0 18px 40px rgba(124, 58, 237, 0.25)'
                  : '0 8px 22px rgba(124, 58, 237, 0.13)',
              }}
            >
              {!isActive && (
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    padding: '28px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center',
                  }}
                >
                  <div style={{ marginBottom: '26px' }}>{detail.icon}</div>

                  <h3
                    style={{
                      color: 'white',
                      fontSize: '30px',
                      fontWeight: '900',
                      lineHeight: '1.2',
                      textShadow: '0 2px 10px rgba(0,0,0,0.18)',
                    }}
                  >
                    {symptom}
                  </h3>
                </div>
              )}

              {isActive && (
                <div
                  style={{
                    padding: '30px 24px',
                    minHeight: '430px',
                    color: 'white',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    textAlign: 'center',
                  }}
                >
                  <div style={{ marginBottom: '16px' }}>{detail.icon}</div>

                  <h3
                    style={{
                      fontSize: '30px',
                      fontWeight: '900',
                      marginBottom: '16px',
                      lineHeight: '1.2',
                    }}
                  >
                    {symptom}
                  </h3>

                  <p
                    style={{
                      fontSize: '16.5px',
                      lineHeight: '1.55',
                      fontWeight: '600',
                      marginBottom: '20px',
                    }}
                  >
                    {detail.desc}
                  </p>

                  <span
                    style={{
                      display: 'inline-block',
                      alignSelf: 'center',
                      background: 'rgba(255,255,255,0.22)',
                      padding: '8px 14px',
                      borderRadius: '999px',
                      fontSize: '14px',
                      fontWeight: '700',
                    }}
                  >
                    {detail.category}
                  </span>

                  <p
                    style={{
                      fontSize: '13px',
                      marginTop: '18px',
                      opacity: 0.9,
                    }}
                  >
                    Tap again to close
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default SymptomCards;