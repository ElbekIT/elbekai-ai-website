export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">About ELBEKAI</h1>
      
      <div className="space-y-8 text-gray-700 dark:text-gray-300">
        <section>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">What is ELBEKAI?</h2>
          <p className="leading-relaxed">
            ELBEKAI is a cutting-edge AI chat platform designed to provide advanced conversational intelligence at your fingertips. 
            Powered by modern AI technology, ELBEKAI offers instant answers, thoughtful discussions, and continuous learning experiences.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Our Mission</h2>
          <p className="leading-relaxed">
            We aim to make advanced AI conversations accessible to everyone through a transparent, credit-based system 
            that rewards engagement and provides multiple ways to earn credits through gaming and premium memberships.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Creator</h2>
          <p className="leading-relaxed">
            ELBEKAI was created by Elbek Qoriyev, a passionate web developer and cybersecurity specialist dedicated to building 
            secure, innovative platforms that empower users with AI technology.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Terms & Privacy</h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Terms of Service</h3>
              <p className="text-sm leading-relaxed">
                By using ELBEKAI, you agree to comply with all applicable laws and regulations. You must be at least 13 years old to use our service. 
                We reserve the right to suspend or terminate accounts that violate our terms, including but not limited to abuse, spam, or malicious activity.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Privacy Policy</h3>
              <p className="text-sm leading-relaxed">
                We collect minimal personal information: your name, email, and profile picture from your Google account. 
                Your chat history and game scores are stored securely in our database. We never share your personal information with third parties without consent.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Data Security</h3>
              <p className="text-sm leading-relaxed">
                All communication is encrypted in transit. Your credits and payment information are protected by industry-standard security measures.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-purple-50 dark:bg-purple-900/20 p-6 rounded-lg">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Contact & Support</h2>
          <p className="leading-relaxed mb-4">
            Have questions or need assistance? We&apos;re here to help. Contact us through the support portal in your dashboard.
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Response times: 24-48 hours during business days
          </p>
        </section>
      </div>
    </div>
  );
}
