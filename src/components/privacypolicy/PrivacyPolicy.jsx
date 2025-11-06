import React from 'react';

const ReturnRefundTerms = () => {
  return (
    <div className="bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto bg-transparent p-6">
        <h1 className="text-3xl font-bold text-left text-gray-900 mb-6">
          Return & Refund Policy
        </h1>
        <p className="text-gray-700 text-lg mb-2">Effective Date: 01-04-2024</p>
        <p className="text-gray-700 mb-4">
          At HitamAstro, we strive to ensure that our customers are fully satisfied with their purchases. 
          Our return and refund policy applies to all astrology products, gemstones, remedies, and digital reports purchased through our website.
        </p>

        <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-4">1. Eligibility for Returns</h2>
        <ul className="list-disc ml-8 text-gray-700">
          <li>The item is damaged or defective upon arrival.</li>
          <li>You have received the wrong product.</li>
          <li>
            Personalized or custom-made items (e.g., astrology reports, consultation bookings, customized yantras) 
            cannot be returned or refunded, as they are created specifically for you.
          </li>
        </ul>

        <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-4">2. Return Process</h2>
        <ul className="list-disc ml-8 text-gray-700">
          <li>
            To initiate a return, please contact us at <a href="mailto:info@hitamastro.com" className="text-blue-600 underline">info@hitamastro.com</a> 
            within 3 days of receiving your order.
          </li>
          <li>Provide your order number, reason for return, and clear photos of the damaged or incorrect item.</li>
          <li>Once approved, we will provide instructions for return shipping.</li>
        </ul>

        <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-4">3. Refunds</h2>
        <ul className="list-disc ml-8 text-gray-700">
          <li>Refunds will be processed once we receive and inspect the returned item.</li>
          <li>Refunds will be issued to your original payment method within 7–10 business days.</li>
          <li>Shipping costs are non-refundable.</li>
        </ul>

        <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-4">4. Non-Refundable Items</h2>
        <ul className="list-disc ml-8 text-gray-700">
          <li>Digital downloads, astrology reports, or consultation services.</li>
          <li>Items damaged due to customer misuse.</li>
        </ul>

      
      </div>
    </div>
  );
};

export default ReturnRefundTerms;
