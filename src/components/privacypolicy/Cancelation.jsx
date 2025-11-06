import React from 'react'

const Cancelation = () => {
  return (
    <div className='bg-gray-100 p-8'>  <h1 className="text-3xl font-bold text-left text-gray-900 mt-10 mb-6">Cancellation Policy</h1>
        <p className="text-gray-700 text-lg mb-2">Effective Date: 01-04-2024</p>

        <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-4">1. Order Cancellations</h2>
        <ul className="list-disc ml-8 text-gray-700">
          <li>Orders can be cancelled within 12 hours of placing them, provided they have not yet been processed or shipped.</li>
          <li>
            To cancel your order, please contact us immediately at 
            <a href="mailto:support@hitamastro.com" className="text-blue-600 underline"> support@hitamastro.com</a>.
          </li>
        </ul>

        <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-4">2. Cancellation of Consultations or Astrology Services</h2>
        <ul className="list-disc ml-8 text-gray-700">
          <li>Appointments or report requests can be cancelled within 24 hours of booking.</li>
          <li>
            Once your report preparation or consultation process has begun, cancellations will not be accepted.
          </li>
        </ul>

        <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-4">3. Rescheduling</h2>
        <p className="text-gray-700">
          If you need to reschedule your appointment, please contact us as soon as possible. 
          We will do our best to accommodate your request based on our availability.
        </p>

        <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-4">4. Refund on Cancellations</h2>
        <p className="text-gray-700">
          If your order is eligible for cancellation, the refund will be processed to your original payment method within 7 business days.
        </p>

        <h1 className="text-3xl font-bold text-left text-gray-900 mt-10 mb-6">Disclaimer</h1>
        <p className="text-gray-700">
          All astrology readings, reports, and remedies provided by HitamAstro are intended for guidance and educational purposes only. 
          We do not guarantee specific outcomes. The user is responsible for their own choices and decisions. 
          By purchasing or using our services, you acknowledge and agree to this disclaimer.
        </p></div>
  )
}

export default Cancelation