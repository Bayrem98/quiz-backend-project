import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Category, CategoryDocument } from '../categories/schemas/category.schema';
import { Question, QuestionDocument } from '../questions/schemas/question.schema';

@Injectable()
export class SeedService implements OnModuleInit {
  constructor(
    @InjectModel(Category.name) private categoryModel: Model<CategoryDocument>,
    @InjectModel(Question.name) private questionModel: Model<QuestionDocument>,
  ) {}

  async onModuleInit() {
    console.log('🚀 Démarrage du seed...');
    await this.seedCategories();
    await this.seedQuestions();
  }

  private async seedCategories() {
    const categoriesCount = await this.categoryModel.countDocuments();
    
    if (categoriesCount === 0) {
      console.log('📝 Création des catégories...');
      const categoriesData = [
        {
          _id: new Types.ObjectId(),
          name: 'astrologie',
          description: 'Testez vos connaissances en astrologie et signes du zodiaque',
        },
        {
          _id: new Types.ObjectId(),
          name: 'numerologie', 
          description: 'Découvrez la signification des chiffres et leur symbolique',
        },
        {
          _id: new Types.ObjectId(),
          name: 'culture-generale',
          description: 'Culture générale sur la voyance et les pratiques divinatoires',
        },
      ];

      await this.categoryModel.insertMany(categoriesData);
      console.log('✅ Catégories créées avec succès');
    } else {
      console.log('📁 Catégories déjà existantes');
    }
  }

  private async seedQuestions() {
    const questionsCount = await this.questionModel.countDocuments();
    
    if (questionsCount === 0) {
      console.log('📝 Création des questions...');
      
      // Récupérer les catégories avec des IDs explicites
      const categories = await this.categoryModel.find().lean();
      console.log('📋 Catégories trouvées:', categories.map(c => ({ name: c.name, id: c._id })));
      
      const astrologieCategory = categories.find(c => c.name === 'astrologie');
      const numerologieCategory = categories.find(c => c.name === 'numerologie');
      const cultureGeneraleCategory = categories.find(c => c.name === 'culture-generale');

      if (!astrologieCategory || !numerologieCategory || !cultureGeneraleCategory) {
        console.error('❌ Certaines catégories sont manquantes');
        return;
      }

      // Créer les questions avec les IDs de catégories directement
     const questionsData = [
        // =============================================
        // ASTROLOGIE - 20 questions
        // =============================================
        {
          text: 'Le signe du Verseau est un signe deau.',
          type: 'true_false',
          options: ['true', 'false'],
          correctAnswer: 'false',
          points: 1,
          category: astrologieCategory._id,
        },
        {
          text: 'Vénus est la planète de lamour en astrologie.',
          type: 'true_false',
          options: ['true', 'false'],
          correctAnswer: 'true',
          points: 1,
          category: astrologieCategory._id,
        },
        {
          text: 'Combien y a-t-il de signes du zodiaque ?',
          type: 'multiple_choice',
          options: ['10', '12', '13', '15'],
          correctAnswer: '12',
          points: 2,
          category: astrologieCategory._id,
        },
        {
          text: 'Quel est le premier signe du zodiaque ?',
          type: 'multiple_choice',
          options: ['Bélier', 'Taureau', 'Cancer', 'Poissons'],
          correctAnswer: 'Bélier',
          points: 2,
          category: astrologieCategory._id,
        },
        {
          text: 'Quel signe est représenté par un lion ?',
          type: 'text_answer',
          options: [],
          correctAnswer: 'Lion',
          points: 3,
          category: astrologieCategory._id,
        },
        {
          text: 'Les Gémeaux sont un signe dair.',
          type: 'true_false',
          options: ['true', 'false'],
          correctAnswer: 'true',
          points: 1,
          category: astrologieCategory._id,
        },
        {
          text: 'Quelle planète gouverne le signe du Scorpion ?',
          type: 'multiple_choice',
          options: ['Mars', 'Pluton', 'Vénus', 'Jupiter'],
          correctAnswer: 'Pluton',
          points: 2,
          category: astrologieCategory._id,
        },
        {
          text: 'Le Sagittaire est un signe de feu.',
          type: 'true_false',
          options: ['true', 'false'],
          correctAnswer: 'true',
          points: 1,
          category: astrologieCategory._id,
        },
        {
          text: 'Quel signe vient après la Balance ?',
          type: 'multiple_choice',
          options: ['Vierge', 'Scorpion', 'Sagittaire', 'Verseau'],
          correctAnswer: 'Scorpion',
          points: 2,
          category: astrologieCategory._id,
        },
        {
          text: 'Quel élément est associé au Cancer ?',
          type: 'text_answer',
          options: [],
          correctAnswer: 'Eau',
          points: 3,
          category: astrologieCategory._id,
        },
        {
          text: 'Uranus est la planète maîtresse du Verseau.',
          type: 'true_false',
          options: ['true', 'false'],
          correctAnswer: 'true',
          points: 1,
          category: astrologieCategory._id,
        },
        {
          text: 'Combien de signes sont de nature cardinale ?',
          type: 'multiple_choice',
          options: ['3', '4', '5', '6'],
          correctAnswer: '4',
          points: 2,
          category: astrologieCategory._id,
        },
        {
          text: 'Quel signe est opposé au Taureau ?',
          type: 'multiple_choice',
          options: ['Vierge', 'Cancer', 'Scorpion', 'Verseau'],
          correctAnswer: 'Scorpion',
          points: 2,
          category: astrologieCategory._id,
        },
        {
          text: 'Quelle planète est en exil en Balance ?',
          type: 'text_answer',
          options: [],
          correctAnswer: 'Mars',
          points: 3,
          category: astrologieCategory._id,
        },
        {
          text: 'Le Capricorne est un signe de terre.',
          type: 'true_false',
          options: ['true', 'false'],
          correctAnswer: 'true',
          points: 1,
          category: astrologieCategory._id,
        },
        {
          text: 'Quel signe est gouverné par la Lune ?',
          type: 'multiple_choice',
          options: ['Cancer', 'Taureau', 'Poissons', 'Lion'],
          correctAnswer: 'Cancer',
          points: 2,
          category: astrologieCategory._id,
        },
        {
          text: 'Les Poissons sont le dernier signe du zodiaque.',
          type: 'true_false',
          options: ['true', 'false'],
          correctAnswer: 'true',
          points: 1,
          category: astrologieCategory._id,
        },
        {
          text: 'Quel signe est connu pour être très analytique ?',
          type: 'multiple_choice',
          options: ['Gémeaux', 'Vierge', 'Sagittaire', 'Verseau'],
          correctAnswer: 'Vierge',
          points: 2,
          category: astrologieCategory._id,
        },
        {
          text: 'Quelle maison astrologique représente les relations ?',
          type: 'text_answer',
          options: [],
          correctAnswer: '7',
          points: 3,
          category: astrologieCategory._id,
        },
        {
          text: 'Jupiter est la planète de la chance.',
          type: 'true_false',
          options: ['true', 'false'],
          correctAnswer: 'true',
          points: 1,
          category: astrologieCategory._id,
        },

        // =============================================
        // NUMÉROLOGIE - 20 questions
        // =============================================
        {
          text: 'Que représente le chiffre 7 en numérologie ?',
          type: 'multiple_choice',
          options: ['Spiritualité', 'Matérialisme', 'Communication', 'Action'],
          correctAnswer: 'Spiritualité',
          points: 2,
          category: numerologieCategory._id,
        },
        {
          text: 'Le chiffre 1 représente le leadership.',
          type: 'true_false',
          options: ['true', 'false'],
          correctAnswer: 'true',
          points: 1,
          category: numerologieCategory._id,
        },
        {
          text: 'Quel chiffre est associé à léquilibre et lharmonie ?',
          type: 'multiple_choice',
          options: ['2', '4', '6', '8'],
          correctAnswer: '6',
          points: 2,
          category: numerologieCategory._id,
        },
        {
          text: 'Le chiffre 4 symbolise la stabilité.',
          type: 'true_false',
          options: ['true', 'false'],
          correctAnswer: 'true',
          points: 1,
          category: numerologieCategory._id,
        },
        {
          text: 'Comment calcule-t-on le chemin de vie en numérologie ?',
          type: 'multiple_choice',
          options: [
            'Addition de la date de naissance',
            'Addition du nom complet',
            'Multiplication des chiffres',
            'Soustraction des voyelles'
          ],
          correctAnswer: 'Addition de la date de naissance',
          points: 2,
          category: numerologieCategory._id,
        },
        {
          text: 'Le chiffre 8 est associé à labondance matérielle.',
          type: 'true_false',
          options: ['true', 'false'],
          correctAnswer: 'true',
          points: 1,
          category: numerologieCategory._id,
        },
        {
          text: 'Quel chiffre représente la fin dun cycle ?',
          type: 'multiple_choice',
          options: ['7', '8', '9', '11'],
          correctAnswer: '9',
          points: 2,
          category: numerologieCategory._id,
        },
        {
          text: 'Le nombre 11 est un nombre maître.',
          type: 'true_false',
          options: ['true', 'false'],
          correctAnswer: 'true',
          points: 1,
          category: numerologieCategory._id,
        },
        {
          text: 'Que symbolise le chiffre 3 en numérologie ?',
          type: 'multiple_choice',
          options: ['Créativité', 'Discipline', 'Solitude', 'Rigueur'],
          correctAnswer: 'Créativité',
          points: 2,
          category: numerologieCategory._id,
        },
        {
          text: 'Le chiffre 5 représente le changement.',
          type: 'true_false',
          options: ['true', 'false'],
          correctAnswer: 'true',
          points: 1,
          category: numerologieCategory._id,
        },
        {
          text: 'Quel est le nombre de lexpression en numérologie ?',
          type: 'text_answer',
          options: [],
          correctAnswer: "Calculé à partir du nom complet",
          points: 3,
          category: numerologieCategory._id,
        },
        {
          text: 'Le chiffre 2 est associé à la coopération.',
          type: 'true_false',
          options: ['true', 'false'],
          correctAnswer: 'true',
          points: 1,
          category: numerologieCategory._id,
        },
        {
          text: 'Quel nombre est considéré comme karmique ?',
          type: 'multiple_choice',
          options: ['13', '14', '16', '19'],
          correctAnswer: '16',
          points: 2,
          category: numerologieCategory._id,
        },
        {
          text: 'Le nombre 22 est un nombre maître.',
          type: 'true_false',
          options: ['true', 'false'],
          correctAnswer: 'true',
          points: 1,
          category: numerologieCategory._id,
        },
        {
          text: 'Que représente le chiffre 9 ?',
          type: 'multiple_choice',
          options: ['Altruisme', 'Individualisme', 'Matérialisme', 'Pragmatisme'],
          correctAnswer: 'Altruisme',
          points: 2,
          category: numerologieCategory._id,
        },
        {
          text: 'En numérologie, on réduit toujours les nombres à un chiffre.',
          type: 'true_false',
          options: ['true', 'false'],
          correctAnswer: 'false',
          points: 1,
          category: numerologieCategory._id,
        },
        {
          text: 'Quel chiffre est associé à la communication ?',
          type: 'multiple_choice',
          options: ['3', '5', '7', '8'],
          correctAnswer: '5',
          points: 2,
          category: numerologieCategory._id,
        },
        {
          text: 'Le nombre 33 est appelé "Maître Enseignant".',
          type: 'true_false',
          options: ['true', 'false'],
          correctAnswer: 'true',
          points: 1,
          category: numerologieCategory._id,
        },
        {
          text: 'Comment appelle-t-on létude des nombres dans un thème numérologique ?',
          type: 'text_answer',
          options: [],
          correctAnswer: 'Cartographie numérologique',
          points: 3,
          category: numerologieCategory._id,
        },
        {
          text: 'Le chiffre 0 représente le potentiel infini.',
          type: 'true_false',
          options: ['true', 'false'],
          correctAnswer: 'true',
          points: 1,
          category: numerologieCategory._id,
        },

        // =============================================
        // CULTURE GÉNÉRALE - 20 questions
        // =============================================
        {
          text: 'Combien y a-t-il de cartes dans un jeu de tarot de Marseille ?',
          type: 'text_answer',
          options: [],
          correctAnswer: '78',
          points: 3,
          category: cultureGeneraleCategory._id,
        },
        {
          text: 'La boule de cristal est un outil de divination.',
          type: 'true_false',
          options: ['true', 'false'],
          correctAnswer: 'true',
          points: 1,
          category: cultureGeneraleCategory._id,
        },
        {
          text: 'Quelle est la pierre associée à la clairvoyance ?',
          type: 'multiple_choice',
          options: ['Améthyste', 'Rubis', 'Émeraude', 'Diamant'],
          correctAnswer: 'Améthyste',
          points: 2,
          category: cultureGeneraleCategory._id,
        },
        {
          text: 'Nostradamus était un célèbre astrologue français.',
          type: 'true_false',
          options: ['true', 'false'],
          correctAnswer: 'true',
          points: 1,
          category: cultureGeneraleCategory._id,
        },
        {
          text: 'Combien y a-t-il dArcanes Majeurs dans le tarot ?',
          type: 'multiple_choice',
          options: ['21', '22', '56', '78'],
          correctAnswer: '22',
          points: 2,
          category: cultureGeneraleCategory._id,
        },
        {
          text: 'Les runes sont un alphabet divinatoire germanique.',
          type: 'true_false',
          options: ['true', 'false'],
          correctAnswer: 'true',
          points: 1,
          category: cultureGeneraleCategory._id,
        },
        {
          text: 'Quel outil de divination utilise les lignes de la main ?',
          type: 'multiple_choice',
          options: ['Chiromancie', 'Cartomancie', 'Numérologie', 'Astrologie'],
          correctAnswer: 'Chiromancie',
          points: 2,
          category: cultureGeneraleCategory._id,
        },
        {
          text: 'Le Yi Jing est un livre de divination chinois.',
          type: 'true_false',
          options: ['true', 'false'],
          correctAnswer: 'true',
          points: 1,
          category: cultureGeneraleCategory._id,
        },
        {
          text: 'Quelle carte du tarot représente la fin dun cycle ?',
          type: 'multiple_choice',
          options: ['Le Monde', 'Le Jugement', 'La Mort', 'Le Mat'],
          correctAnswer: 'Le Monde',
          points: 2,
          category: cultureGeneraleCategory._id,
        },
        {
          text: 'La radiesthésie utilise un pendule.',
          type: 'true_false',
          options: ['true', 'false'],
          correctAnswer: 'true',
          points: 1,
          category: cultureGeneraleCategory._id,
        },
        {
          text: 'Quelle civilisation a développ lastrologie horaire ?',
          type: 'text_answer',
          options: [],
          correctAnswer: 'Civilisation arabe',
          points: 3,
          category: cultureGeneraleCategory._id,
        },
        {
          text: 'Les cartes de Oracle sont différentes des cartes de Tarot.',
          type: 'true_false',
          options: ['true', 'false'],
          correctAnswer: 'true',
          points: 1,
          category: cultureGeneraleCategory._id,
        },
        {
          text: 'Quel est le symbole alchimique pour lor ?',
          type: 'multiple_choice',
          options: ['Soleil', 'Lune', 'Mercure', 'Vénus'],
          correctAnswer: 'Soleil',
          points: 2,
          category: cultureGeneraleCategory._id,
        },
        {
          text: 'La lithothérapie utilise les pierres pour soigner.',
          type: 'true_false',
          options: ['true', 'false'],
          correctAnswer: 'true',
          points: 1,
          category: cultureGeneraleCategory._id,
        },
        {
          text: 'Combien de runes composent lalphabet Futhark ancien ?',
          type: 'multiple_choice',
          options: ['24', '25', '26', '28'],
          correctAnswer: '24',
          points: 2,
          category: cultureGeneraleCategory._id,
        },
        {
          text: 'Le Zodiaque a été inventé au Moyen-Âge.',
          type: 'true_false',
          options: ['true', 'false'],
          correctAnswer: 'false',
          points: 1,
          category: cultureGeneraleCategory._id,
        },
        {
          text: 'Quelle pratique divinatoire utilise les feuilles de thé ?',
          type: 'multiple_choice',
          options: ['Tasséographie', 'Cristallomancie', 'Pyromancie', 'Hydromancie'],
          correctAnswer: 'Tasséographie',
          points: 2,
          category: cultureGeneraleCategory._id,
        },
        {
          text: 'Les chakras font partie du système énergétique indien.',
          type: 'true_false',
          options: ['true', 'false'],
          correctAnswer: 'true',
          points: 1,
          category: cultureGeneraleCategory._id,
        },
        {
          text: 'Quel animal est souvent associé à la magie et la mystique ?',
          type: 'text_answer',
          options: [],
          correctAnswer: 'Chat',
          points: 3,
          category: cultureGeneraleCategory._id,
        },
        {
          text: 'La Wicca est une religion moderne basée sur danciennes traditions.',
          type: 'true_false',
          options: ['true', 'false'],
          correctAnswer: 'true',
          points: 1,
          category: cultureGeneraleCategory._id,
        },
      ];

      const createdQuestions = await this.questionModel.insertMany(questionsData);
      console.log(`✅ ${createdQuestions.length} questions créées avec succès`);

      // Vérifier que les questions ont bien été créées
      const verifyQuestions = await this.questionModel.find().lean();
      console.log('🔍 Questions en base:', verifyQuestions.map(q => ({ 
        text: q.text.substring(0, 30) + '...', 
        category: q.category 
      })));

    } else {
      console.log('📁 Questions déjà existantes');
    }
  }
}