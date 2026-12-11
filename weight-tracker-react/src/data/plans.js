export const MEAL_PLANS = {
  loss: {
    veg: [
      {
        id: 'm1',
        slot: 'Breakfast',
        name: 'Oats, Chia & Berry Bowl',
        portion: '1 bowl (250g)',
        calories: 320,
        macros: '12g P · 48g C · 8g F',
        alt: {
          name: 'Moong Dal Chilla + Mint Chutney',
          portion: '2 chillas',
          calories: 310,
          macros: '16g P · 40g C · 7g F'
        }
      },
      {
        id: 'm2',
        slot: 'Lunch',
        name: 'Grilled Paneer & Quinoa Salad',
        portion: '150g paneer + 1 cup quinoa',
        calories: 480,
        macros: '28g P · 42g C · 18g F',
        alt: {
          name: 'Rajma + Brown Rice + Cucumber Salad',
          portion: '1 cup rajma + 1/2 cup rice',
          calories: 460,
          macros: '18g P · 68g C · 9g F'
        }
      },
      {
        id: 'm3',
        slot: 'Snack',
        name: 'Roasted Makhana & Green Tea',
        portion: '30g makhana + 1 cup tea',
        calories: 140,
        macros: '4g P · 22g C · 3g F',
        alt: {
          name: 'Apple Slices + 10 Almonds',
          portion: '1 medium apple + 10 almonds',
          calories: 160,
          macros: '4g P · 21g C · 7g F'
        }
      },
      {
        id: 'm4',
        slot: 'Dinner',
        name: 'Tofu & Mixed Veggie Stir-Fry',
        portion: '150g tofu + 2 cups veggies',
        calories: 360,
        macros: '24g P · 26g C · 14g F',
        alt: {
          name: 'Lentil Soup + 1 Multigrain Roti',
          portion: '1.5 cups soup + 1 roti',
          calories: 350,
          macros: '18g P · 50g C · 6g F'
        }
      }
    ],
    'non-veg': [
      {
        id: 'm1',
        slot: 'Breakfast',
        name: '2 Boiled Eggs + Whole Wheat Toast',
        portion: '2 eggs + 2 slices toast',
        calories: 330,
        macros: '18g P · 32g C · 12g F',
        alt: {
          name: 'Egg White Omelette + Spinach',
          portion: '3 egg whites + 1 cup spinach',
          calories: 290,
          macros: '22g P · 18g C · 10g F'
        }
      },
      {
        id: 'm2',
        slot: 'Lunch',
        name: 'Grilled Chicken Breast & Quinoa',
        portion: '150g chicken + 1 cup quinoa',
        calories: 490,
        macros: '42g P · 40g C · 12g F',
        alt: {
          name: 'Tuna Salad + Mixed Greens',
          portion: '1 can tuna + 2 cups greens',
          calories: 440,
          macros: '38g P · 24g C · 16g F'
        }
      },
      {
        id: 'm3',
        slot: 'Snack',
        name: 'Greek Yogurt + Berries',
        portion: '150g yogurt + 1/2 cup berries',
        calories: 150,
        macros: '14g P · 16g C · 2g F',
        alt: {
          name: 'Green Tea + 10 Almonds',
          portion: '1 cup + 10 almonds',
          calories: 130,
          macros: '4g P · 4g C · 11g F'
        }
      },
      {
        id: 'm4',
        slot: 'Dinner',
        name: 'Steamed Fish + Stir-Fry Veggies',
        portion: '160g fish + 2 cups veggies',
        calories: 370,
        macros: '36g P · 20g C · 12g F',
        alt: {
          name: 'Chicken Clear Soup + Sautéed Broccoli',
          portion: '2 cups soup + 1 cup broccoli',
          calories: 340,
          macros: '32g P · 18g C · 10g F'
        }
      }
    ]
  },
  gain: {
    veg: [
      {
        id: 'm1',
        slot: 'Breakfast',
        name: 'Peanut Butter Banana Smoothie + Oats',
        portion: '1 large glass + 50g oats',
        calories: 620,
        macros: '22g P · 82g C · 22g F',
        alt: {
          name: 'Paneer Paratha + Curd',
          portion: '2 parathas + 1 cup curd',
          calories: 640,
          macros: '24g P · 74g C · 26g F'
        }
      },
      {
        id: 'm2',
        slot: 'Lunch',
        name: 'Dal Makhani, Jeera Rice & Paneer',
        portion: '1.5 cups rice + 1 cup dal + 100g paneer',
        calories: 780,
        macros: '32g P · 96g C · 26g F',
        alt: {
          name: 'Chole + 3 Rotis + Sweet Lassi',
          portion: '1.5 cups chole + 3 rotis',
          calories: 760,
          macros: '26g P · 110g C · 20g F'
        }
      },
      {
        id: 'm3',
        slot: 'Snack',
        name: 'Mixed Nuts, Dates & Protein Shake',
        portion: '40g nuts + 4 dates + 1 scoop',
        calories: 450,
        macros: '28g P · 36g C · 22g F',
        alt: {
          name: 'Cheese & Avocado Whole-Grain Sandwich',
          portion: '1 large sandwich',
          calories: 440,
          macros: '18g P · 42g C · 22g F'
        }
      },
      {
        id: 'm4',
        slot: 'Dinner',
        name: 'Soya Chunks Curry + Sweet Potato',
        portion: '100g soya + 200g sweet potato',
        calories: 650,
        macros: '44g P · 78g C · 14g F',
        alt: {
          name: 'Paneer Bhurji + 3 Chapati',
          portion: '150g paneer + 3 chapati',
          calories: 660,
          macros: '32g P · 68g C · 26g F'
        }
      }
    ],
    'non-veg': [
      {
        id: 'm1',
        slot: 'Breakfast',
        name: '3 Whole Eggs + Peanut Butter Toast + Banana',
        portion: '3 eggs + 2 toasts + 1 banana',
        calories: 640,
        macros: '30g P · 58g C · 28g F',
        alt: {
          name: 'Chicken Sausage Omelette + Hash Browns',
          portion: '3 eggs + 100g sausage',
          calories: 620,
          macros: '34g P · 44g C · 32g F'
        }
      },
      {
        id: 'm2',
        slot: 'Lunch',
        name: 'Chicken Curry + Basmati Rice + Curd',
        portion: '200g chicken + 1.5 cups rice',
        calories: 800,
        macros: '48g P · 92g C · 22g F',
        alt: {
          name: 'Grilled Salmon + Quinoa + Avocado',
          portion: '180g salmon + 1.5 cups quinoa',
          calories: 780,
          macros: '44g P · 68g C · 32g F'
        }
      },
      {
        id: 'm3',
        slot: 'Snack',
        name: 'Whey Protein Shake + Dates & Almonds',
        portion: '1 scoop + 4 dates + 20g almonds',
        calories: 430,
        macros: '28g P · 34g C · 18g F',
        alt: {
          name: '2 Boiled Eggs + Banana Milkshake',
          portion: '2 eggs + 1 glass shake',
          calories: 450,
          macros: '22g P · 48g C · 18g F'
        }
      },
      {
        id: 'm4',
        slot: 'Dinner',
        name: 'Steak / Chicken Breast + Sweet Potato Mash',
        portion: '200g meat + 250g sweet potato',
        calories: 680,
        macros: '46g P · 68g C · 20g F',
        alt: {
          name: 'Egg Curry + 3 Rotis',
          portion: '3 eggs + 3 rotis',
          calories: 660,
          macros: '28g P · 78g C · 24g F'
        }
      }
    ]
  }
};

export const WORKOUT_PLANS = {
  loss: [
    {
      id: 'w1',
      name: 'Brisk Walk / Jogging',
      detail: '25 mins · Steady cardio',
      steps: [
        'Start with 3 minutes of easy walking to warm up.',
        'Maintain a brisk pace where you can talk in short sentences.',
        'Keep shoulders relaxed and swing arms naturally.',
        'Cool down with 2 minutes of slow walking.'
      ]
    },
    {
      id: 'w2',
      name: 'Full-Body HIIT Circuit',
      detail: '3 rounds · 15 mins',
      steps: [
        '30s Jumping Jacks → 15s rest.',
        '30s Bodyweight Squats → 15s rest.',
        '30s Mountain Climbers → 15s rest.',
        '30s Plank Hold → 60s rest between rounds.'
      ]
    }
  ],
  gain: [
    {
      id: 'w1',
      name: 'Compound Strength: Squats & Push-Ups',
      detail: '4 sets × 8–12 reps · 30 mins',
      steps: [
        'Stand with feet shoulder-width apart, chest up.',
        'Lower hips back and down until thighs are parallel to the floor.',
        'Drive through your heels to stand back up.',
        'Rest 90 seconds between sets for muscle recovery.'
      ]
    },
    {
      id: 'w2',
      name: 'Upper Body & Core Hypertrophy',
      detail: '3 sets × 10–12 reps · 20 mins',
      steps: [
        'Perform Dumbbell Rows or Inverted Rows with controlled tempo.',
        'Follow with Overhead Shoulder Press (3 sets × 10 reps).',
        'Finish with 3 sets of 45-second Plank holds.'
      ]
    }
  ]
};

export const BOOST_MESSAGES = [
  'Great job! Keep that momentum going!',
  'One step closer to your target weight!',
  'Consistency beats intensity—nice work!',
  'Awesome! Check out what is Up Next.'
];
