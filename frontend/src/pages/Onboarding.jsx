import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Moon, ArrowRight, CheckCircle } from 'lucide-react';
import { userAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';

const WOMEN_WELLNESS_TRIGGERS = {
  puberty: {
    ageGroup: 'Teenagers & Youth',
    label: 'Starting Periods / Puberty',
    desc: 'Mood changes, body changes, cramps, confusion, and emotional sensitivity after periods begin.',
    symptoms: [
      'Mood Swings',
      'Cramps',
      'Heavy Bleeding',
      'Body Changes',
      'Confusion',
      'Emotional Sensitivity',
      'Anxiety',
      'Low Confidence',
      'Acne',
      'Fatigue',
    ],
  },

  pms: {
    ageGroup: 'Teenagers & Youth',
    label: 'Severe PMS / PMDD',
    desc: 'Strong sadness, anger, anxiety, crying spells, or emotional crashes before periods.',
    symptoms: [
      'Anger Before Periods',
      'Sadness Before Periods',
      'Crying Spells',
      'Irritability',
      'Anxiety',
      'Mood Crashes',
      'Feeling Out of Control',
      'Low Energy',
      'Sleep Issues',
      'Food Cravings',
    ],
  },

  pcos: {
    ageGroup: 'Adults & Reproductive Age',
    label: 'Irregular Periods / PCOS Concerns',
    desc: 'Stress related to delayed periods, acne, weight changes, hair growth, or hormonal imbalance.',
    symptoms: [
      'Irregular Periods',
      'Missed Periods',
      'Acne',
      'Weight Gain',
      'Hair Thinning',
      'Excess Facial Hair',
      'Mood Swings',
      'Fatigue',
      'Sugar Cravings',
      'Low Confidence',
    ],
  },

  periodPain: {
    ageGroup: 'Adults & Reproductive Age',
    label: 'Severe Period Pain / Heavy Bleeding',
    desc: 'Pain, tiredness, and emotional stress caused by painful or heavy periods.',
    symptoms: [
      'Severe Cramps',
      'Heavy Bleeding',
      'Back Pain',
      'Bloating',
      'Headache',
      'Nausea',
      'Fatigue',
      'Mood Swings',
      'Dizziness',
      'Difficulty Doing Daily Work',
    ],
  },

  infertility: {
    ageGroup: 'Adults & Reproductive Age',
    label: 'Infertility / Difficulty Conceiving',
    desc: 'Emotional pressure, anxiety, sadness, and stress while trying to become pregnant.',
    symptoms: [
      'Anxiety',
      'Sadness',
      'Family Pressure',
      'Hopelessness',
      'Overthinking',
      'Emotional Exhaustion',
      'Jealousy or Comparison',
      'Low Self-Worth',
      'Sleep Issues',
      'Stress',
    ],
  },

  pregnancyStress: {
    ageGroup: 'Adults & Reproductive Age',
    label: 'Pregnancy Stress',
    desc: 'Physical and emotional changes during pregnancy, including fear, mood swings, and body changes.',
    symptoms: [
      'Morning Sickness',
      'Fatigue',
      'Back Pain',
      'Mood Changes',
      'Fear',
      'Sleep Issues',
      'Food Cravings',
      'Body Image Concerns',
      'Anxiety',
      'Emotional Sensitivity',
    ],
  },

  pregnancyLoss: {
    ageGroup: 'Adults & Reproductive Age',
    label: 'Pregnancy Loss / Miscarriage',
    desc: 'Grief, shock, sadness, guilt, or trauma after losing a pregnancy.',
    symptoms: [
      'Grief',
      'Shock',
      'Guilt',
      'Crying Often',
      'Loneliness',
      'Emotional Numbness',
      'Anger',
      'Sleep Issues',
      'Loss of Interest',
      'Deep Sadness',
    ],
  },

  postpartum: {
    ageGroup: 'Adults & Reproductive Age',
    label: 'Postpartum Emotional Changes',
    desc: 'Baby blues, postpartum depression, anxiety, exhaustion, and identity changes after childbirth.',
    symptoms: [
      'Low Mood',
      'Baby Blues',
      'Anxiety',
      'Exhaustion',
      'Sleep Deprivation',
      'Feeling Overwhelmed',
      'Crying Often',
      'Irritability',
      'Loneliness',
      'Loss of Interest',
      'Difficulty Bonding',
    ],
  },

  menopause: {
    ageGroup: 'Middle Age & Menopause',
    label: 'Perimenopause / Menopause',
    desc: 'Hormonal changes causing mood crashes, brain fog, hot flashes, night sweats, and sleep problems.',
    symptoms: [
      'Hot Flashes',
      'Night Sweats',
      'Brain Fog',
      'Forgetfulness',
      'Sleep Issues',
      'Mood Swings',
      'Anxiety',
      'Irritability',
      'Low Motivation',
      'Joint Pain',
      'Heart Palpitations',
      'Weight Changes',
      'Low Libido',
      'Vaginal Dryness',
      'Painful Sex',
      'Urinary Frequency',
      'Period Changes',
    ],
  },

  emptyNest: {
    ageGroup: 'Middle Age & Menopause',
    label: 'Empty Nest Feeling',
    desc: 'Loneliness, sadness, and loss of identity when children grow up or leave home.',
    symptoms: [
      'Loneliness',
      'Loss of Purpose',
      'Sadness',
      'Feeling Unwanted',
      'Overthinking',
      'Low Motivation',
      'Emotional Emptiness',
      'Sleep Issues',
      'Anxiety',
    ],
  },

  familyStress: {
    ageGroup: 'Middle Age & Menopause',
    label: 'Relationship / Family Stress',
    desc: 'Emotional pressure due to marriage issues, caregiving, family conflict, or lack of support.',
    symptoms: [
      'Stress',
      'Anger',
      'Anxiety',
      'Feeling Unsupported',
      'Emotional Exhaustion',
      'Crying Often',
      'Overthinking',
      'Sleep Issues',
      'Low Mood',
    ],
  },

  majorLoss: {
    ageGroup: 'Middle Age & Menopause',
    label: 'Major Life Loss / Grief',
    desc: 'Deep emotional pain after losing a child, parent, partner, or someone very close.',
    symptoms: [
      'Grief',
      'Deep Sadness',
      'Shock',
      'Loneliness',
      'Loss of Interest',
      'Sleep Issues',
      'Crying Often',
      'Emotional Numbness',
      'Hopelessness',
      'Low Energy',
    ],
  },

  widowhood: {
    ageGroup: 'Old Age',
    label: 'Spousal Loss / Widowhood',
    desc: 'Grief, isolation, fear, and lifestyle change after losing a husband or partner.',
    symptoms: [
      'Grief',
      'Isolation',
      'Fear',
      'Lifestyle Change',
      'Deep Sadness',
      'Loneliness',
      'Sleep Issues',
      'Loss of Appetite',
      'Low Energy',
      'Emotional Dependence',
    ],
  },

  independenceLoss: {
    ageGroup: 'Old Age',
    label: 'Loss of Independence',
    desc: 'Anxiety, frustration, sadness, or helplessness due to aging, health issues, or needing support.',
    symptoms: [
      'Helplessness',
      'Anxiety',
      'Frustration',
      'Low Confidence',
      'Fear of Burdening Others',
      'Sadness',
      'Loneliness',
      'Low Motivation',
      'Sleep Issues',
    ],
  },

  agingHealth: {
    ageGroup: 'Old Age',
    label: 'Chronic Health / Aging Stress',
    desc: 'Emotional impact of long-term illness, pain, reduced mobility, or fear about aging.',
    symptoms: [
      'Body Pain',
      'Fatigue',
      'Fear',
      'Low Mood',
      'Anxiety',
      'Reduced Mobility',
      'Sleep Issues',
      'Feeling Dependent',
      'Loneliness',
    ],
  },
};

const Onboarding = () => {
  const navigate = useNavigate();
  const { updateUser } = useAuth();

  const [step, setStep] = useState(1);
  const [age, setAge] = useState('');
  const [selectedTriggers, setSelectedTriggers] = useState([]);
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const toggleTrigger = (triggerKey) => {
    setSelectedTriggers((prev) =>
      prev.includes(triggerKey)
        ? prev.filter((item) => item !== triggerKey)
        : [...prev, triggerKey]
    );
  };

  const toggleSymptom = (symptom) => {
    setSelectedSymptoms((prev) =>
      prev.includes(symptom)
        ? prev.filter((item) => item !== symptom)
        : [...prev, symptom]
    );
  };

  const symptomList = [
    ...new Set(
      selectedTriggers.flatMap(
        (triggerKey) => WOMEN_WELLNESS_TRIGGERS[triggerKey]?.symptoms || []
      )
    ),
  ];

  const groupedTriggers = Object.keys(WOMEN_WELLNESS_TRIGGERS).reduce(
    (acc, key) => {
      const group = WOMEN_WELLNESS_TRIGGERS[key].ageGroup;

      if (!acc[group]) {
        acc[group] = [];
      }

      acc[group].push({
        key,
        ...WOMEN_WELLNESS_TRIGGERS[key],
      });

      return acc;
    },
    {}
  );

  const finishOnboarding = async () => {
  setError('');

  if (!age) {
    setError('Please enter your age.');
    return;
  }

  if (selectedTriggers.length === 0) {
    setError('Please select at least one concern.');
    return;
  }

  if (selectedSymptoms.length === 0) {
    setError('Please select at least one symptom.');
    return;
  }

  const token = localStorage.getItem('luna_token');

  if (!token) {
    setError('Login session expired. Please login again.');
    navigate('/login');
    return;
  }

  const selectedTriggerDetails = selectedTriggers.map((key) => ({
    key,
    label: WOMEN_WELLNESS_TRIGGERS[key].label,
    ageGroup: WOMEN_WELLNESS_TRIGGERS[key].ageGroup,
    desc: WOMEN_WELLNESS_TRIGGERS[key].desc,
  }));

  const onboardingData = {
    age: Number(age),
    wellnessTriggers: selectedTriggerDetails,
    symptoms: selectedSymptoms,
  };

  try {
    setSaving(true);

    const res = await userAPI.saveOnboarding(onboardingData);

    updateUser(res.data.user);

    navigate('/dashboard', { replace: true });
  } catch (err) {
    console.error('Failed to save onboarding:', err.response?.data || err.message);

    setError(
      err.response?.data?.message ||
        'Could not save your answers. Please try again.'
    );
  } finally {
    setSaving(false);
  }
};


  return (
    <div className="min-h-screen bg-gradient-to-br from-luna-50 via-white to-blush-50 flex items-center justify-center px-6 py-10">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-xl border border-luna-100 p-8 animate-fade-in-up">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-luna-500 to-blush-400 flex items-center justify-center">
            <Moon className="w-6 h-6 text-white" />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-luna-900">
              Personalize Your Wellness Space
            </h1>
            <p className="text-sm text-luna-600">
              Select what you are going through so your dashboard can be personalized.
            </p>
          </div>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 font-medium">
            ⚠️ {error}
          </div>
        )}

        {step === 1 && (
          <div>
            <h2 className="text-xl font-bold text-luna-900 mb-3">
              First, what is your age?
            </h2>

            <input
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="Enter your age"
              min="1"
              max="120"
              className="w-full px-4 py-3 border-2 border-luna-200 rounded-xl focus:border-luna-500 focus:outline-none"
            />

            <button
              onClick={() => setStep(2)}
              disabled={!age}
              className="mt-6 w-full py-3 bg-gradient-to-r from-luna-500 to-blush-400 text-white font-bold rounded-xl disabled:opacity-40 flex items-center justify-center gap-2"
            >
              Continue <ArrowRight size={18} />
            </button>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="text-xl font-bold text-luna-900 mb-2">
              What are you currently experiencing?
            </h2>

            <p className="text-sm text-luna-600 mb-6">
              Choose one or more life-stage concerns.
            </p>

            <div className="space-y-6 max-h-[460px] overflow-y-auto pr-2">
              {Object.entries(groupedTriggers).map(([group, items]) => (
                <div key={group}>
                  <h3 className="text-lg font-bold text-luna-800 mb-3">
                    {group}
                  </h3>

                  <div className="grid md:grid-cols-2 gap-3">
                    {items.map((item) => (
                      <button
                        type="button"
                        key={item.key}
                        onClick={() => toggleTrigger(item.key)}
                        className={`p-4 rounded-2xl border-2 text-left transition ${
                          selectedTriggers.includes(item.key)
                            ? 'border-luna-500 bg-luna-50 text-luna-900'
                            : 'border-luna-100 bg-white text-luna-700 hover:bg-luna-50'
                        }`}
                      >
                        <div className="font-bold">{item.label}</div>

                        <div className="text-sm mt-1 opacity-75">
                          {item.desc}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-3 mt-6">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="w-1/3 py-3 border-2 border-luna-300 text-luna-700 font-bold rounded-xl hover:bg-luna-50"
              >
                Back
              </button>

              <button
                type="button"
                onClick={() => setStep(3)}
                disabled={selectedTriggers.length === 0}
                className="w-2/3 py-3 bg-gradient-to-r from-luna-500 to-blush-400 text-white font-bold rounded-xl disabled:opacity-40 flex items-center justify-center gap-2"
              >
                Continue <ArrowRight size={18} />
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 className="text-xl font-bold text-luna-900 mb-2">
              Select the symptoms you relate to
            </h2>

            <p className="text-sm text-luna-600 mb-6">
              This checklist is personalized based on the concerns you selected.
            </p>

            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3 max-h-[430px] overflow-y-auto pr-2">
              {symptomList.map((symptom) => (
                <button
                  type="button"
                  key={symptom}
                  onClick={() => toggleSymptom(symptom)}
                  className={`p-3 rounded-xl border-2 text-left text-sm font-medium transition flex items-center gap-2 ${
                    selectedSymptoms.includes(symptom)
                      ? 'border-blush-400 bg-blush-50 text-luna-900'
                      : 'border-luna-100 bg-white text-luna-700 hover:bg-luna-50'
                  }`}
                >
                  {selectedSymptoms.includes(symptom) && (
                    <CheckCircle
                      size={16}
                      className="text-blush-500 flex-shrink-0"
                    />
                  )}

                  {symptom}
                </button>
              ))}
            </div>

            <div className="flex gap-3 mt-6">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="w-1/3 py-3 border-2 border-luna-300 text-luna-700 font-bold rounded-xl hover:bg-luna-50"
              >
                Back
              </button>

              <button
                type="button"
                onClick={finishOnboarding}
                disabled={selectedSymptoms.length === 0 || saving}
                className="w-2/3 py-3 bg-gradient-to-r from-luna-500 to-blush-400 text-white font-bold rounded-xl disabled:opacity-40"
              >
                {saving ? 'Saving...' : 'Go to My Dashboard'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Onboarding;