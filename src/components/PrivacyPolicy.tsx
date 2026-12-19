import { PRIVACY_POLICY_VERSION } from "@/lib/privacy-policy";

type PrivacyPolicyProps = {
  locale: "en" | "fr";
};

export default function PrivacyPolicy({ locale }: PrivacyPolicyProps) {
  const isFrench = locale === "fr";

  return (
    <article className="mx-auto max-w-4xl px-6 py-12 text-slate-800">
      <h1 className="text-3xl font-bold text-blue-900">
        {isFrench ? "Politique de confidentialité" : "Privacy Policy"}
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        {isFrench ? "Version" : "Version"} : {PRIVACY_POLICY_VERSION}
      </p>
      <p className="mt-6 leading-relaxed">
        {isFrench
          ? "Hope of Horizons Group (HOH Group) traite les informations personnelles envoyées sur ce site afin de répondre aux demandes et de gérer les candidatures et abonnements."
          : "Hope of Horizons Group (HOH Group) processes personal information submitted through this website to respond to enquiries and manage applications and subscriptions."}
      </p>

      <section className="mt-8">
        <h2 className="text-xl font-semibold text-blue-800">
          {isFrench ? "Informations collectées" : "Information we collect"}
        </h2>
        <p className="mt-2 leading-relaxed">
          {isFrench
            ? "Selon le formulaire utilisé, nous pouvons collecter votre nom, vos coordonnées (dont votre adresse e-mail et votre numéro WhatsApp), votre pays de résidence, des renseignements sur votre profil ou votre demande, ainsi que les renseignements de passeport saisis dans le formulaire étudiant. Le formulaire de contact recueille les informations que vous y inscrivez. L’inscription à la newsletter recueille votre adresse e-mail."
            : "Depending on the form you use, we may collect your name, contact details (including email address and WhatsApp number), country of residence, information about your profile or request, and passport details entered in the student form. The contact form collects the information you provide. Newsletter sign-up collects your email address."}
        </p>
        <p className="mt-2 leading-relaxed">
          {isFrench
            ? "Le formulaire étudiant permet également de joindre un fichier facultatif — passeport, diplôme ou carte scolaire — au format PDF, JPG, JPEG ou PNG, dans la limite de 4 Mo."
            : "The student form also allows you to optionally attach one passport, diploma, or student-card file in PDF, JPG, JPEG, or PNG format, up to 4 MB."}
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-semibold text-blue-800">
          {isFrench ? "Utilisation des informations" : "How we use information"}
        </h2>
        <p className="mt-2 leading-relaxed">
          {isFrench
            ? "Nous utilisons ces informations pour traiter les demandes et candidatures, communiquer avec vous, gérer les abonnements à la newsletter et protéger le fonctionnement du site. Les pièces étudiantes ne sont accessibles qu’aux administrateurs autorisés pour l’examen de la demande."
            : "We use this information to process enquiries and applications, communicate with you, manage newsletter subscriptions, and operate the website. Student documents are available only to authorized administrators for reviewing the application."}
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-semibold text-blue-800">
          {isFrench ? "Consentement" : "Consent"}
        </h2>
        <p className="mt-2 leading-relaxed">
          {isFrench
            ? "L’envoi du formulaire étudiant nécessite votre consentement au traitement des données et pièces d’identité indiquées ci-dessus. La date et la version de cette politique acceptée sont enregistrées avec la demande. Vous pouvez retirer votre consentement ou demander la suppression de vos informations en contactant HOH Group."
            : "Submitting the student form requires your consent to the processing of the data and identity documents described above. The consent date and accepted policy version are recorded with the application. You may withdraw consent or request deletion by contacting HOH Group."}
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-semibold text-blue-800">
          {isFrench ? "Stockage et prestataires" : "Storage and service providers"}
        </h2>
        <p className="mt-2 leading-relaxed">
          {isFrench
            ? "Les demandes et pièces jointes sont conservées dans la base de données configurée pour le site. Les fonctions d’administration sont protégées par une authentification. Pour envoyer la newsletter, l’adresse e-mail des abonnés et le contenu du message sont transmis au service SMTP configuré par HOH Group. Les prestataires d’hébergement, de base de données et d’envoi de courriels peuvent traiter les informations nécessaires à ces services."
            : "Applications and attachments are stored in the database configured for this website. Administrative features are protected by authentication. To send newsletters, subscribers’ email addresses and the message content are sent through the SMTP service configured by HOH Group. Hosting, database, and email service providers may process information as needed to provide these services."}
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-semibold text-blue-800">
          {isFrench ? "Conservation et suppression" : "Retention and deletion"}
        </h2>
        <p className="mt-2 leading-relaxed">
          {isFrench
            ? "Aucune suppression automatique n’est actuellement configurée. Les dossiers étudiants et leurs pièces jointes sont conservés jusqu’à leur suppression manuelle par un administrateur. Les autres demandes restent dans la base de données jusqu’à leur suppression. Après désinscription de la newsletter, l’adresse et son statut de désinscription sont conservés afin d’éviter de nouveaux envois."
            : "No automatic deletion is currently configured. Student applications and their attachments are kept until an administrator deletes them manually. Other enquiries remain in the database until deleted. After unsubscribing from the newsletter, the email address and unsubscribe status are retained to prevent further mailings."}
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-semibold text-blue-800">
          {isFrench ? "Vos demandes et contact" : "Your requests and contact"}
        </h2>
        <p className="mt-2 leading-relaxed">
          {isFrench
            ? "Pour demander l’accès à vos informations, leur rectification ou leur suppression, ou pour poser une question sur leur traitement, contactez HOH Group via la page"
            : "To request access to your information, its correction or deletion, or to ask a question about its processing, contact HOH Group through the"}
          {" "}
          <a
            href={isFrench ? "/fr/contact" : "/en/contact"}
            className="font-medium text-blue-700 underline"
          >
            {isFrench ? "Contact" : "Contact page"}
          </a>
          {isFrench ? "." : "."}
        </p>
      </section>
    </article>
  );
}
