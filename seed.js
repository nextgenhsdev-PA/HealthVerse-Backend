// backend/seed.js
// Run once to fill database with test data
// Command: node seed.js

const mongoose = require('mongoose');
const Doctor   = require('./models/Doctor');
const Patient  = require('./models/Patient');
require('dotenv').config();

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB connected');

    // Clear all existing data
    await Doctor.deleteMany({});
    await Patient.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // ── Create Doctors ─────────────────────────────────────
    await Doctor.create([
      {
        name:      'Dr. Smith',
        email:     'doctor@hospital.com',
        password:  '1234',
        role:      'doctor',
        specialty: 'Cardiology',
        hospital:  'NextGen Hospital',
        phone:     '555-0001',
      },
      {
        name:      'Dr. Adams',
        email:     'adams@hospital.com',
        password:  '1234',
        role:      'doctor',
        specialty: 'Neurology',
        hospital:  'NextGen Hospital',
        phone:     '555-0002',
      },
      {
        name:      'Admin User',
        email:     'admin@hospital.com',
        password:  'admin123',
        role:      'admin',
        specialty: 'Administration',
        hospital:  'NextGen Hospital',
        phone:     '555-0003',
      },
    ]);
    console.log('👨‍⚕️  Doctors created');

    // ── Create Patients ────────────────────────────────────
    await Patient.insertMany([
      {
        name: 'John Doe', age: 45, gender: 'Male', blood: 'O+',
        condition: 'Hypertension', ward: 'Cardiology', status: 'Stable',
        phone: '555-0123', email: 'john.doe@email.com',
        address: '123 Maple St, Springfield',
        admitted: 'Mar 10, 2024', doctor: 'Dr. Smith',
        dob: '1979-06-15', nationalId: 'NID-1979-JD-001',
        occupation: 'Engineer', maritalStatus: 'Married', language: 'English',
        emergencyName: 'Mary Doe', emergencyRel: 'Wife', emergencyPhone: '555-0124',
        insuranceProvider: 'BlueCross', policyNumber: 'BC-2021-00123', groupId: 'GRP-SPR-001',
        history: ['Appendectomy 2015', 'Dust Allergy', 'Hypertension diagnosed 2020'],
        prescriptions: [
          { drug:'Lisinopril', dose:'10mg', freq:'Once daily', start:'Mar 10, 2024', end:'Apr 10, 2024', status:'Active' },
          { drug:'Amlodipine', dose:'5mg',  freq:'Once daily', start:'Mar 10, 2024', end:'Apr 10, 2024', status:'Active' },
        ],
        labResults: [
          { test:'Blood Sugar',  date:'Mar 11, 2024', result:'95 mg/dL',          status:'Normal', dept:'Biochemistry', size:'0.5 MB' },
          { test:'Blood Panel',  date:'Mar 11, 2024', result:'Hemoglobin 13.8',   status:'Normal', dept:'Hematology',   size:'1.2 MB' },
          { test:'ECG',          date:'Mar 12, 2024', result:'Normal sinus rhythm',status:'Normal', dept:'Cardiology',  size:'2.1 MB' },
        ],
        visits: [
          { date:'Mar 11, 2024', reason:'Follow-up', notes:'BP stable. Continue medication.' },
          { date:'Mar 10, 2024', reason:'Admission',  notes:'Admitted for hypertension.' },
        ],
        encounters: [
          { date:'Mar 11, 2024', type:'Follow-up',
            subjective:'Mild headache in mornings.',
            objective:'BP 122/82. HR 72. No edema.',
            assessment:'Hypertension — well controlled.',
            plan:'Continue Lisinopril 10mg. Review in 4 weeks.' },
        ],
        immunizations: [
          { vaccine:'COVID-19 (Pfizer)', date:'Jun 2021', nextDue:'N/A' },
          { vaccine:'Influenza',         date:'Jan 2024', nextDue:'Jan 2025' },
        ],
        vitals: { bp:'120/80', hr:72, rr:16, temp:'98.6°F', o2:'98%', height:'175 cm', weight:70, bmi:'22.9' },
      },
      {
        name: 'Jane Smith', age: 32, gender: 'Female', blood: 'A-',
        condition: 'Post-op Recovery', ward: 'Surgery', status: 'Active',
        phone: '555-0199', email: 'jane.smith@email.com',
        address: '456 Oak Ave, Riverside',
        admitted: 'Mar 12, 2024', doctor: 'Dr. Adams',
        dob: '1992-09-20', nationalId: 'NID-1992-JS-002',
        occupation: 'Teacher', maritalStatus: 'Single', language: 'English',
        emergencyName: 'Tom Smith', emergencyRel: 'Brother', emergencyPhone: '555-0200',
        insuranceProvider: 'Aetna', policyNumber: 'AE-2022-00456', groupId: 'GRP-RIV-002',
        history: ['No major history', 'Appendectomy Mar 2024'],
        prescriptions: [
          { drug:'Amoxicillin', dose:'500mg', freq:'Twice daily', start:'Mar 12, 2024', end:'Mar 19, 2024', status:'Completed' },
          { drug:'Paracetamol', dose:'1g',    freq:'Every 6 hours',start:'Mar 12, 2024', end:'Mar 17, 2024', status:'Completed' },
        ],
        labResults: [
          { test:'Hemoglobin', date:'Mar 12, 2024', result:'12.5 g/dL',           status:'Normal', dept:'Hematology',  size:'0.8 MB' },
          { test:'CRP',        date:'Mar 13, 2024', result:'15 mg/L mild elevation',status:'Review', dept:'Biochemistry',size:'0.4 MB' },
        ],
        visits: [
          { date:'Mar 13, 2024', reason:'Post-op Day 1', notes:'Vitals stable. Wound clean.' },
          { date:'Mar 12, 2024', reason:'Surgery',        notes:'Appendectomy successful.' },
        ],
        encounters: [
          { date:'Mar 13, 2024', type:'Post-op Check',
            subjective:'Mild pain at incision. Appetite returning.',
            objective:'Wound clean. No infection. CRP mild.',
            assessment:'Recovery progressing normally.',
            plan:'Continue antibiotics. Discharge in 2 days.' },
        ],
        immunizations: [
          { vaccine:'COVID-19 (Moderna)', date:'Aug 2021', nextDue:'N/A' },
          { vaccine:'Tetanus',            date:'Mar 2024', nextDue:'Mar 2029' },
        ],
        vitals: { bp:'110/70', hr:68, rr:15, temp:'98.4°F', o2:'99%', height:'165 cm', weight:62, bmi:'22.8' },
      },
      {
        name: 'Alex Johnson', age: 58, gender: 'Male', blood: 'B+',
        condition: 'Diabetes Type 2', ward: 'Endocrinology', status: 'Active',
        phone: '555-0311', email: 'alex.johnson@email.com',
        address: '789 Pine Rd, Lakewood',
        admitted: 'Mar 8, 2024', doctor: 'Dr. Smith',
        dob: '1966-02-14', nationalId: 'NID-1966-AJ-003',
        occupation: 'Accountant', maritalStatus: 'Married', language: 'English',
        emergencyName: 'Linda Johnson', emergencyRel: 'Wife', emergencyPhone: '555-0312',
        insuranceProvider: 'UnitedHealth', policyNumber: 'UH-2019-00789', groupId: 'GRP-LAK-003',
        history: ['Diabetes T2 2018', 'High cholesterol 2019'],
        prescriptions: [
          { drug:'Metformin',    dose:'500mg', freq:'Twice daily', start:'Mar 8, 2024', end:'Sep 8, 2024', status:'Active' },
          { drug:'Atorvastatin', dose:'20mg',  freq:'Once daily',  start:'Mar 8, 2024', end:'Sep 8, 2024', status:'Active' },
        ],
        labResults: [
          { test:'HbA1c',          date:'Mar 9, 2024', result:'8.1% elevated', status:'Urgent', dept:'Endocrinology', size:'0.6 MB' },
          { test:'Fasting Glucose',date:'Mar 9, 2024', result:'162 mg/dL',     status:'Urgent', dept:'Biochemistry',  size:'0.4 MB' },
          { test:'Lipid Panel',    date:'Mar 9, 2024', result:'LDL 145 mg/dL', status:'Review', dept:'Biochemistry',  size:'0.7 MB' },
        ],
        visits: [
          { date:'Mar 9, 2024', reason:'Lab Review', notes:'HbA1c elevated. Dietary counselling.' },
          { date:'Mar 8, 2024', reason:'Admission',   notes:'Uncontrolled blood sugar.' },
        ],
        encounters: [
          { date:'Mar 9, 2024', type:'Lab Review',
            subjective:'Increased thirst and fatigue 3 weeks.',
            objective:'FBS 162. HbA1c 8.1%. Weight 88kg.',
            assessment:'Poorly controlled Diabetes T2.',
            plan:'Increase Metformin. Strict diet. Recheck 6 weeks.' },
        ],
        immunizations: [
          { vaccine:'Influenza',    date:'Dec 2023', nextDue:'Dec 2024' },
          { vaccine:'Pneumococcal', date:'Jan 2024', nextDue:'N/A' },
        ],
        vitals: { bp:'135/88', hr:80, rr:18, temp:'98.7°F', o2:'97%', height:'178 cm', weight:88, bmi:'27.8' },
      },
      {
        name: 'Maria Garcia', age: 27, gender: 'Female', blood: 'AB+',
        condition: 'Migraine', ward: 'Neurology', status: 'Stable',
        phone: '555-0422', email: 'maria.garcia@email.com',
        address: '321 Elm St, Greenfield',
        admitted: 'Mar 14, 2024', doctor: 'Dr. Adams',
        dob: '1997-11-03', nationalId: 'NID-1997-MG-004',
        occupation: 'Designer', maritalStatus: 'Single', language: 'English',
        emergencyName: 'Carlos Garcia', emergencyRel: 'Father', emergencyPhone: '555-0423',
        insuranceProvider: 'Cigna', policyNumber: 'CG-2023-01011', groupId: 'GRP-GRN-004',
        history: ['Chronic migraine 2019', 'Seasonal allergies'],
        prescriptions: [
          { drug:'Sumatriptan', dose:'50mg', freq:'As needed',  start:'Mar 14, 2024', end:'Ongoing',      status:'Active' },
          { drug:'Propranolol', dose:'40mg', freq:'Once daily', start:'Mar 14, 2024', end:'May 14, 2024', status:'Active' },
        ],
        labResults: [
          { test:'MRI Brain', date:'Mar 15, 2024', result:'No abnormality',     status:'Normal', dept:'Radiology', size:'42 MB'  },
          { test:'EEG',       date:'Mar 15, 2024', result:'Normal wave pattern',status:'Normal', dept:'Neurology', size:'3.1 MB' },
        ],
        visits: [
          { date:'Mar 15, 2024', reason:'Check-up',  notes:'MRI clear. Meds started.' },
          { date:'Mar 14, 2024', reason:'Admission',  notes:'Severe migraine episode.' },
        ],
        encounters: [
          { date:'Mar 15, 2024', type:'Check-up',
            subjective:'3-4 migraines per week. Light sensitivity.',
            objective:'Neurological exam normal. MRI clear.',
            assessment:'Chronic migraine — prophylaxis needed.',
            plan:'Start Propranolol. Sleep hygiene advice.' },
        ],
        immunizations: [
          { vaccine:'COVID-19 (Pfizer)', date:'Jul 2021', nextDue:'N/A' },
          { vaccine:'Influenza',         date:'Feb 2024', nextDue:'Feb 2025' },
        ],
        vitals: { bp:'115/74', hr:66, rr:14, temp:'98.2°F', o2:'99%', height:'162 cm', weight:57, bmi:'21.7' },
      },
      {
        name: 'Robert Brown', age: 65, gender: 'Male', blood: 'O-',
        condition: 'COPD', ward: 'Pulmonology', status: 'Critical',
        phone: '555-0533', email: 'robert.brown@email.com',
        address: '654 Cedar Blvd, Hilltown',
        admitted: 'Mar 5, 2024', doctor: 'Dr. Smith',
        dob: '1959-04-22', nationalId: 'NID-1959-RB-005',
        occupation: 'Retired', maritalStatus: 'Widowed', language: 'English',
        emergencyName: 'Susan Brown', emergencyRel: 'Daughter', emergencyPhone: '555-0534',
        insuranceProvider: 'Medicare', policyNumber: 'MC-2015-00567', groupId: 'GRP-HIT-005',
        history: ['COPD 2018', 'Smoker 35 years quit 2020', 'Hypertension 2015'],
        prescriptions: [
          { drug:'Salbutamol',  dose:'100mcg', freq:'As needed',  start:'Mar 5, 2024', end:'Ongoing',      status:'Active' },
          { drug:'Tiotropium',  dose:'18mcg',  freq:'Once daily', start:'Mar 5, 2024', end:'Ongoing',      status:'Active' },
          { drug:'Prednisolone',dose:'30mg',   freq:'Once daily', start:'Mar 5, 2024', end:'Mar 12, 2024', status:'Completed' },
        ],
        labResults: [
          { test:'Chest X-Ray', date:'Mar 6, 2024', result:'Hyperinflation COPD', status:'Review', dept:'Radiology',   size:'18 MB'  },
          { test:'ABG',         date:'Mar 6, 2024', result:'PaO2 58 hypoxemia',   status:'Urgent', dept:'Hematology',  size:'0.6 MB' },
          { test:'Spirometry',  date:'Mar 7, 2024', result:'FEV1/FVC 0.61',       status:'Review', dept:'Pulmonology', size:'1.2 MB' },
        ],
        visits: [
          { date:'Mar 7, 2024', reason:'Review',    notes:'O2 improving with nebulisation.' },
          { date:'Mar 5, 2024', reason:'Emergency',  notes:'COPD exacerbation. O2 88%.' },
        ],
        encounters: [
          { date:'Mar 7, 2024', type:'Daily Review',
            subjective:'Breathlessness on exertion. Improving.',
            objective:'O2 93% on 2L. RR 22. Reduced air entry.',
            assessment:'COPD exacerbation — improving.',
            plan:'Continue nebulisers. Wean O2. Physio referral.' },
        ],
        immunizations: [
          { vaccine:'Pneumococcal',      date:'Jan 2024', nextDue:'N/A' },
          { vaccine:'Influenza',         date:'Nov 2023', nextDue:'Nov 2024' },
          { vaccine:'COVID-19 (Pfizer)', date:'Oct 2021', nextDue:'N/A' },
        ],
        vitals: { bp:'148/92', hr:94, rr:24, temp:'99.2°F', o2:'93%', height:'170 cm', weight:74, bmi:'25.6' },
      },
      {
        name: 'Emily Davis', age: 41, gender: 'Female', blood: 'A+',
        condition: 'Anxiety Disorder', ward: 'Psychiatry', status: 'Stable',
        phone: '555-0644', email: 'emily.davis@email.com',
        address: '987 Birch Lane, Westville',
        admitted: 'Mar 15, 2024', doctor: 'Dr. Adams',
        dob: '1983-07-30', nationalId: 'NID-1983-ED-006',
        occupation: 'Marketing Manager', maritalStatus: 'Divorced', language: 'English',
        emergencyName: 'Paul Davis', emergencyRel: 'Brother', emergencyPhone: '555-0645',
        insuranceProvider: 'Humana', policyNumber: 'HM-2022-00890', groupId: 'GRP-WES-006',
        history: ['GAD 2021', 'Depression 2020 resolved'],
        prescriptions: [
          { drug:'Sertraline', dose:'50mg',  freq:'Once daily', start:'Mar 15, 2024', end:'Sep 15, 2024', status:'Active' },
          { drug:'Lorazepam',  dose:'0.5mg', freq:'As needed',  start:'Mar 15, 2024', end:'Apr 15, 2024', status:'Active' },
        ],
        labResults: [
          { test:'Thyroid Panel', date:'Mar 16, 2024', result:'TSH 2.4 normal', status:'Normal', dept:'Endocrinology', size:'0.9 MB' },
          { test:'CBC',           date:'Mar 16, 2024', result:'All normal',      status:'Normal', dept:'Hematology',   size:'1.0 MB' },
        ],
        visits: [
          { date:'Mar 16, 2024', reason:'CBT Session', notes:'Anxiety improving.' },
          { date:'Mar 15, 2024', reason:'Admission',   notes:'Panic attack. Meds started.' },
        ],
        encounters: [
          { date:'Mar 16, 2024', type:'CBT Session',
            subjective:'Reduced panic attacks. Sleep disrupted.',
            objective:'GAD-7 score 10 down from 18.',
            assessment:'GAD improving with therapy.',
            plan:'Continue Sertraline. Weekly CBT. Mindfulness.' },
        ],
        immunizations: [
          { vaccine:'COVID-19 (Moderna)', date:'Sep 2021', nextDue:'N/A' },
          { vaccine:'Influenza',          date:'Jan 2024', nextDue:'Jan 2025' },
        ],
        vitals: { bp:'118/76', hr:76, rr:16, temp:'98.5°F', o2:'99%', height:'167 cm', weight:65, bmi:'23.3' },
      },
    ]);
    console.log('👥  6 patients created');

    console.log('\n🎉 Database seeded!');
    console.log('─────────────────────────────────────');
    console.log('  Doctor 1:  doctor@hospital.com / 1234');
    console.log('  Doctor 2:  adams@hospital.com  / 1234');
    console.log('  Admin:     admin@hospital.com  / admin123');
    console.log('─────────────────────────────────────\n');

  } catch (err) {
    console.error('❌ Seed error:', err);
  } finally {
    mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
};

seed();
