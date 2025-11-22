// ============================================
// SCRIPT DE PROTECTION - Formation JavaScript
// À ajouter au DÉBUT de CHAQUE page de votre formation
// ============================================

(function() {
    'use strict';

    // ============================================
    // CONFIGURATION
    // ============================================
    
    const CONFIG = {
        activationPage: 'activation.html',  // Page d'activation
        checkInterval: 5000,                 // Vérifier toutes les 5 secondes
        storageKey: 'formationJsActivated',
        licenseKey: 'formationJsLicense'
    };

    // Base de données des licences valides
    // EN PRODUCTION: Remplacer par un appel API sécurisé
    const validLicenses = {
        "ABC1-DEF2-GHI3-JKL4": {
            email: "client1@example.com",
            dateAchat: "2024-01-15",
            actif: true
        },
        "TEST-1234-5678-DEMO": {
            email: "demo@example.com",
            dateAchat: "2024-01-20",
            actif: true
        },
        "XYZ9-UVW8-RST7-OPQ6": {
            email: "client2@example.com",
            dateAchat: "2024-01-18",
            actif: true
        }
    };

    // ============================================
    // FONCTIONS DE VÉRIFICATION
    // ============================================

    function verifierActivation() {
        // Vérifier si activé
        const isActivated = localStorage.getItem(CONFIG.storageKey);
        
        if (isActivated !== 'true') {
            redirectToActivation('Accès non autorisé');
            return false;
        }

        // Récupérer les données de licence
        const licenseData = localStorage.getItem(CONFIG.licenseKey);
        
        if (!licenseData) {
            redirectToActivation('Données de licence manquantes');
            return false;
        }

        try {
            const license = JSON.parse(licenseData);
            
            // Vérifier la validité de la licence
            if (!license.licenseKey || !validLicenses[license.licenseKey]) {
                redirectToActivation('Licence invalide');
                return false;
            }

            // Vérifier si la licence est toujours active
            if (!validLicenses[license.licenseKey].actif) {
                localStorage.removeItem(CONFIG.storageKey);
                localStorage.removeItem(CONFIG.licenseKey);
                redirectToActivation('Licence désactivée');
                return false;
            }

            return true;

        } catch (error) {
            console.error('Erreur de vérification:', error);
            redirectToActivation('Erreur de vérification');
            return false;
        }
    }

    function redirectToActivation(raison) {
        console.log('Redirection vers activation:', raison);
        
        // Effacer le contenu de la page
        document.body.innerHTML = `
            <div style="
                display: flex;
                align-items: center;
                justify-content: center;
                min-height: 100vh;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                font-family: Arial, sans-serif;
                text-align: center;
                padding: 20px;
            ">
                <div style="
                    background: white;
                    padding: 40px;
                    border-radius: 15px;
                    box-shadow: 0 10px 30px rgba(0,0,0,0.3);
                    max-width: 400px;
                ">
                    <div style="font-size: 4em; margin-bottom: 20px;">🔒</div>
                    <h2 style="color: #667eea; margin-bottom: 15px;">Accès Restreint</h2>
                    <p style="color: #666; margin-bottom: 30px;">
                        Cette formation nécessite une licence valide.<br>
                        Redirection vers la page d'activation...
                    </p>
                    <div style="
                        width: 40px;
                        height: 40px;
                        border: 4px solid #f3f3f3;
                        border-top: 4px solid #667eea;
                        border-radius: 50%;
                        animation: spin 1s linear infinite;
                        margin: 0 auto;
                    "></div>
                </div>
            </div>
            <style>
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
            </style>
        `;

        // Rediriger après 2 secondes
        setTimeout(() => {
            window.location.href = CONFIG.activationPage;
        }, 2000);
    }

    // ============================================
    // PROTECTION CONTRE LA MANIPULATION
    // ============================================

    function protegerConsole() {
        // Détecter l'ouverture de la console (optionnel)
        const devtools = {
            isOpen: false,
            orientation: null
        };

        const threshold = 160;
        
        const detectDevTools = () => {
            const widthThreshold = window.outerWidth - window.innerWidth > threshold;
            const heightThreshold = window.outerHeight - window.innerHeight > threshold;
            const orientation = widthThreshold ? 'vertical' : 'horizontal';

            if (!(heightThreshold && widthThreshold) &&
                ((window.Firebug && window.Firebug.chrome && window.Firebug.chrome.isInitialized) || widthThreshold || heightThreshold)) {
                if (!devtools.isOpen || devtools.orientation !== orientation) {
                    console.log('⚠️ Console détectée');
                }
                devtools.isOpen = true;
                devtools.orientation = orientation;
            } else {
                if (devtools.isOpen) {
                    console.log('ℹ️ Console fermée');
                }
                devtools.isOpen = false;
                devtools.orientation = null;
            }
        };

        // Vérifier périodiquement
        setInterval(detectDevTools, 500);
    }

    // ============================================
    // VÉRIFICATION PÉRIODIQUE
    // ============================================

    function demarrerVerificationPeriodique() {
        // Vérifier régulièrement que la licence est toujours valide
        setInterval(() => {
            if (!verifierActivation()) {
                console.log('Licence invalidée pendant la session');
            }
        }, CONFIG.checkInterval);
    }

    // ============================================
    // PROTECTION CONTRE LE CLIC DROIT (OPTIONNEL)
    // ============================================

    function desactiverClicDroit() {
        // Désactiver le clic droit (optionnel, peut être gênant)
        document.addEventListener('contextmenu', function(e) {
            e.preventDefault();
            console.log('🛡️ Clic droit désactivé');
            return false;
        });
    }

    // ============================================
    // PROTECTION CONTRE LA COPIE (OPTIONNEL)
    // ============================================

    function limiterCopie() {
        // Limiter la copie de texte (optionnel)
        document.addEventListener('copy', function(e) {
            console.log('📋 Tentative de copie détectée');
            // Vous pouvez limiter ou modifier ce qui est copié
        });
    }

    // ============================================
    // AFFICHAGE D'INFORMATIONS DE LICENCE
    // ============================================

    function afficherInfoLicence() {
        try {
            const licenseData = JSON.parse(localStorage.getItem(CONFIG.licenseKey));
            
            if (licenseData) {
                console.log('✅ Formation activée');
                console.log('📧 Email:', licenseData.email);
                console.log('📅 Activée le:', new Date(licenseData.activatedAt).toLocaleDateString('fr-FR'));
                
                // Ajouter un badge discret dans la page
                const badge = document.createElement('div');
                badge.style.cssText = `
                    position: fixed;
                    bottom: 20px;
                    right: 20px;
                    background: rgba(76, 175, 80, 0.9);
                    color: white;
                    padding: 10px 15px;
                    border-radius: 25px;
                    font-size: 12px;
                    font-family: Arial, sans-serif;
                    z-index: 9999;
                    box-shadow: 0 4px 15px rgba(0,0,0,0.2);
                `;
                badge.innerHTML = `✅ Licence Active`;
                document.body.appendChild(badge);
            }
        } catch (error) {
            console.error('Erreur affichage licence:', error);
        }
    }

    // ============================================
    // TRACKING (OPTIONNEL)
    // ============================================

    function envoyerTracking() {
        // Vous pouvez tracker l'utilisation (optionnel)
        const licenseData = JSON.parse(localStorage.getItem(CONFIG.licenseKey) || '{}');
        
        const trackingData = {
            licenseKey: licenseData.licenseKey,
            page: window.location.pathname,
            timestamp: new Date().toISOString(),
            userAgent: navigator.userAgent
        };

        console.log('📊 Tracking:', trackingData);
        
        // EN PRODUCTION: Envoyer à votre serveur
        // fetch('https://votre-api.com/track', {
        //     method: 'POST',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify(trackingData)
        // });
    }

    // ============================================
    // INITIALISATION
    // ============================================

    function initialiser() {
        console.log('🔒 Système de protection initialisé');

        // Vérification immédiate
        if (!verifierActivation()) {
            return;
        }

        // Afficher les informations de licence
        afficherInfoLicence();

        // Démarrer la vérification périodique
        demarrerVerificationPeriodique();

        // Protection de la console (optionnel)
        protegerConsole();

        // Désactiver clic droit (optionnel - commentez si gênant)
        // desactiverClicDroit();

        // Tracking (optionnel)
        envoyerTracking();

        console.log('✅ Protection active - Formation accessible');
    }

    // ============================================
    // LANCEMENT
    // ============================================

    // Attendre que le DOM soit chargé
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initialiser);
    } else {
        initialiser();
    }

    // Empêcher la suppression du script de protection
    Object.freeze(CONFIG);

})();

// ============================================
// INSTRUCTIONS D'INTÉGRATION
// ============================================

/*

COMMENT UTILISER CE SCRIPT :

1. DANS VOTRE FORMATION HTML :
   Ajoutez cette ligne au DÉBUT de chaque page (juste après <body>) :
   
   <script src="protection.js"></script>

2. STRUCTURE DE FICHIERS :
   
   votre-formation/
   ├── activation.html        (Page d'activation - fournie)
   ├── protection.js          (Ce script)
   ├── formation.html         (Votre formation protégée)
   └── autres-pages.html      (Autres pages protégées)

3. HÉBERGEMENT SUR VERCEL :
   
   - Uploadez tous les fichiers sur Vercel
   - URL publique : https://votre-formation.vercel.app
   - Les utilisateurs arrivent sur activation.html en premier
   - Après activation, accès à formation.html

4. GUMROAD - ENVOI AUTOMATIQUE DES CLÉS :
   
   Dans l'email de confirmation Gumroad, ajoutez :
   
   "Merci pour votre achat !
   
   Votre clé de licence : XXXX-XXXX-XXXX-XXXX
   
   Pour activer votre formation :
   1. Allez sur https://votre-formation.vercel.app
   2. Entrez votre clé de licence
   3. Accédez à la formation complète
   
   Besoin d'aide ? support@votre-site.com"

5. GÉNÉRER DES CLÉS :
   
   Utilisez le générateur fourni (voir fichier suivant)
   ou créez-les manuellement au format : XXXX-XXXX-XXXX-XXXX

6. PERSONNALISATION :
   
   - Ligne 16 : Changez 'activation.html' si nécessaire
   - Ligne 23-38 : Ajoutez vos vraies clés de licence
   - Ligne 184 : Activez/Désactivez la protection du clic droit
   - Ligne 189 : Activez/Désactivez le tracking

7. SÉCURITÉ AVANCÉE (OPTIONNEL) :
   
   Pour une meilleure sécurité, remplacez validLicenses par un appel API :
   
   async function verifierLicenceAPI(key) {
       const response = await fetch('https://votre-api.com/verify', {
           method: 'POST',
           body: JSON.stringify({ key }),
           headers: { 'Content-Type': 'application/json' }
       });
       return await response.json();
   }

*/