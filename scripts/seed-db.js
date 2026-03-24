const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const dataDir = path.join(__dirname, '..', 'data');
const dbPath = path.join(dataDir, 'db.json');

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const passwordEmployee = bcrypt.hashSync('Employee123!', 10);
const passwordAdmin = bcrypt.hashSync('Admin123!', 10);
const passwordOwner = bcrypt.hashSync('Owner123!', 10);

const currentYear = new Date().getFullYear();
const todayIso = new Date().toISOString();

const database = {
  users: [
    {
      id: 1,
      email: 'employee@example.com',
      password_hash: passwordEmployee,
      full_name: 'Jean Employé',
      role: 'employee',
      department: 'Ventes',
      status: 'active',
      deactivated_at: null,
      deactivated_by: null,
      created_at: todayIso
    },
    {
      id: 2,
      email: 'admin@example.com',
      password_hash: passwordAdmin,
      full_name: 'Marie Admin',
      role: 'hr_admin',
      department: 'RH',
      status: 'active',
      deactivated_at: null,
      deactivated_by: null,
      created_at: todayIso
    },
    {
      id: 3,
      email: 'owner@example.com',
      password_hash: passwordOwner,
      full_name: 'Pierre Owner',
      role: 'owner',
      department: 'Direction',
      status: 'active',
      deactivated_at: null,
      deactivated_by: null,
      created_at: todayIso
    },
    {
      id: 4,
      email: 'celine@example.com',
      password_hash: passwordEmployee,
      full_name: 'Céline Assistante',
      role: 'employee',
      department: 'Marketing',
      status: 'active',
      deactivated_at: null,
      deactivated_by: null,
      created_at: todayIso
    },
    {
      id: 5,
      email: 'samir@example.com',
      password_hash: passwordEmployee,
      full_name: 'Samir Technicien',
      role: 'employee',
      department: 'Support',
      status: 'active',
      deactivated_at: null,
      deactivated_by: null,
      created_at: todayIso
    }
  ],
  offers: [
    {
      id: 1,
      title: 'Séjour à Marrakech',
      description: 'Découvrez la ville rouge et ses souks authentiques',
      destination: 'Marrakech, Maroc',
      start_date: `${currentYear}-06-15`,
      end_date: `${currentYear}-06-22`,
      duration: '7 jours / 6 nuits',
      price: 1500,
      max_participants: 20,
      current_participants: 5,
      application_deadline: `${currentYear}-06-01`,
      hotel_name: 'Hotel Marrakech Palace',
      conditions: 'Réservation non remboursable',
      images: [],
      status: 'Disponible',
      created_by: 2,
      created_at: todayIso
    },
    {
      id: 2,
      title: 'Plage à Essaouira',
      description: "Relaxation au bord de l'Océan Atlantique",
      destination: 'Essaouira, Maroc',
      start_date: `${currentYear}-07-01`,
      end_date: `${currentYear}-07-08`,
      duration: '7 jours / 6 nuits',
      price: 1200,
      max_participants: 30,
      current_participants: 12,
      application_deadline: `${currentYear}-06-15`,
      hotel_name: 'Hotel Atlas Essaouira',
      conditions: 'Petit-déjeuner inclus',
      images: [],
      status: 'Disponible',
      created_by: 2,
      created_at: todayIso
    },
    {
      id: 3,
      title: 'Trek dans le Sahara',
      description: 'Aventure inoubliable dans le désert du Sahara',
      destination: 'Merzouga, Maroc',
      start_date: `${currentYear}-08-10`,
      end_date: `${currentYear}-08-17`,
      duration: '7 jours / 6 nuits',
      price: 1800,
      max_participants: 15,
      current_participants: 7,
      application_deadline: `${currentYear}-07-25`,
      hotel_name: 'Auberge Sahara Dreams',
      conditions: 'Guide professionnel inclus',
      images: [],
      status: 'Disponible',
      created_by: 2,
      created_at: todayIso
    }
  ],
  requests: [
    {
      id: 1,
      user_id: 1,
      offer_id: null,
      type: 'leave',
      start_date: `${currentYear}-04-10`,
      end_date: `${currentYear}-04-14`,
      selected_start_date: null,
      selected_end_date: null,
      reason: 'Retraite équipe',
      status: 'En cours / En attente RH',
      approved_by: null,
      approval_date: null,
      approval_reason: null,
      auto_rejection_reason: null,
      created_at: todayIso
    },
    {
      id: 2,
      user_id: 4,
      offer_id: 1,
      type: 'offer',
      start_date: null,
      end_date: null,
      selected_start_date: null,
      selected_end_date: null,
      reason: 'Souhait de découvrir Marrakech',
      status: 'Acceptée',
      approved_by: 2,
      approval_date: todayIso,
      approval_reason: 'Profil compatible',
      auto_rejection_reason: null,
      created_at: todayIso
    },
    {
      id: 3,
      user_id: 5,
      offer_id: 2,
      type: 'offer',
      start_date: null,
      end_date: null,
      selected_start_date: null,
      selected_end_date: null,
      reason: 'Besoin de repos',
      status: 'Refusée',
      approved_by: 2,
      approval_date: todayIso,
      approval_reason: 'Quota dépassé',
      auto_rejection_reason: null,
      created_at: todayIso
    },
    {
      id: 4,
      user_id: 1,
      offer_id: 3,
      type: 'offer',
      start_date: null,
      end_date: null,
      selected_start_date: null,
      selected_end_date: null,
      reason: 'Partir en trekking',
      status: 'Refus automatique',
      approved_by: null,
      approval_date: null,
      approval_reason: null,
      auto_rejection_reason: 'Vous avez déjà postulé à cette offre',
      created_at: todayIso
    },
    {
      id: 5,
      user_id: 5,
      offer_id: null,
      type: 'leave',
      start_date: `${currentYear}-05-20`,
      end_date: `${currentYear}-05-24`,
      selected_start_date: null,
      selected_end_date: null,
      reason: 'Formation externe',
      status: 'En cours / En attente RH',
      approved_by: null,
      approval_date: null,
      approval_reason: null,
      auto_rejection_reason: null,
      created_at: todayIso
    }
  ],
  leave_balances: [
    {
      id: 1,
      user_id: 1,
      annual_leave: 30,
      used_leave: 5,
      remaining_leave: 25,
      year: currentYear,
      days_worked: 0,
      calculated_leave: 0,
      manual_adjustment: 0,
      adjustment_reason: null,
      updated_at: todayIso
    },
    {
      id: 2,
      user_id: 2,
      annual_leave: 30,
      used_leave: 0,
      remaining_leave: 30,
      year: currentYear,
      days_worked: 0,
      calculated_leave: 0,
      manual_adjustment: 0,
      adjustment_reason: null,
      updated_at: todayIso
    },
    {
      id: 3,
      user_id: 3,
      annual_leave: 30,
      used_leave: 0,
      remaining_leave: 30,
      year: currentYear,
      days_worked: 0,
      calculated_leave: 0,
      manual_adjustment: 0,
      adjustment_reason: null,
      updated_at: todayIso
    },
    {
      id: 4,
      user_id: 4,
      annual_leave: 30,
      used_leave: 8,
      remaining_leave: 22,
      year: currentYear,
      days_worked: 0,
      calculated_leave: 0,
      manual_adjustment: 0,
      adjustment_reason: null,
      updated_at: todayIso
    },
    {
      id: 5,
      user_id: 5,
      annual_leave: 30,
      used_leave: 3,
      remaining_leave: 27,
      year: currentYear,
      days_worked: 0,
      calculated_leave: 0,
      manual_adjustment: 0,
      adjustment_reason: null,
      updated_at: todayIso
    }
  ],
  activity_logs: [],
  system_settings: []
};

fs.writeFileSync(dbPath, JSON.stringify(database, null, 2), 'utf-8');

console.log('Base de donnees creee avec succes a', dbPath);
console.log('\nUtilisateurs de test:');
console.log('  - Email: employee@example.com, Mot de passe: Employee123!');
console.log('  - Email: admin@example.com, Mot de passe: Admin123!');
console.log('  - Email: owner@example.com, Mot de passe: Owner123!');
