// Cards given against a fixed deposit. Every figure is from the bank's or card company's own page, read on 28 Dec 2026.
// [card, bank, minimum FD, limit as a share of the FD, yearly cost, worth knowing, page]
export const fdCards = [
 ['SBM novio', 'SBM Bank India', '₹2,000', '90%', 'Free for life', 'Virtual card from ₹2,000. The plastic card needs ₹10,000', 'https://www.novio.in/fixed-deposit-credit-card/sbm-rupay'],
 ['FIRST EA₹N', 'IDFC FIRST Bank', '₹5,000', '100%', 'No yearly fee', 'Virtual RuPay card, made for UPI', 'https://www.idfcfirst.bank.in/credit-card/secured-rupay-credit-card'],
 ['811 Dream Different', 'Kotak Mahindra Bank', '₹10,000', 'Not stated', '₹500 to join, then free', '2% cashback once you spend ₹10,000 in a cycle, up to ₹500', 'https://www.kotak811.bank.in/credit-cards/811-dream-different-credit-card-against-fd'],
 ['Hello Cashback', 'IDFC FIRST Bank', '₹10,000', '100%', '₹1,000 + GST', 'Fee goes away at ₹2 lakh of spending in a year', 'https://www.idfcfirst.bank.in/credit-card/hello-cashback-credit-card'],
 ['My Zone Easy', 'Axis Bank', '₹15,000', '80% to 90%', '₹500 + GST', '25% back on film tickets, up to ₹1,000 a year', 'https://www.axis.bank.in/cards/credit-card/my-zone-easy-credit-card'],
 ['FIRST WOW!', 'IDFC FIRST Bank', '₹20,000', '100%', 'No yearly fee', 'No foreign currency markup', 'https://www.idfcfirst.bank.in/credit-card/credit-card-against-fixed-deposits'],
 ['SBI Card Unnati', 'SBI Card', '₹25,000', 'Not stated', 'Free for 4 years', '₹499 + GST a year from the fifth year', 'https://www.sbicard.com/en/personal/credit-cards/sbi-card-unnati.html'],
 ['Coral or Instant Platinum', 'ICICI Bank', '₹50,000', 'Up to 90%', 'Not stated on the FD page', 'FD must run at least 180 days and renew by itself', 'https://www.icici.bank.in/personal-banking/cards/credit-card/credit-card-against-fixed-deposit'],
];
export const fdPage = {
 slug: 'fd-backed', nav: 'Cards against an FD', h1: 'Credit cards against a fixed deposit', title: 'Credit Card Against FD: Minimum Deposit, Limit and Fees',
 desc: 'Eight FD-backed credit cards compared by minimum deposit, credit limit and fee, for students, first-time users and people with a low score.',
 intro: 'If banks keep saying no, you can put down a fixed deposit and get a card against it. The deposit keeps earning interest while the card builds your credit history. The smallest one here starts at ₹2,000.',
 picks: [
  ['To begin with very little money', 'SBM novio takes ₹2,000 for a virtual card. FIRST EA₹N takes ₹5,000 and gives you the full amount as your limit. Both work for UPI payments.'],
  ['For a trip abroad', 'FIRST WOW! adds no foreign currency markup and has no yearly fee. You need ₹20,000 in the deposit.'],
  ['For everyday cashback', 'Kotak 811 pays 2%, but only in a cycle where you spend ₹10,000 or more. You also have to claim it in the app within 30 days.'],
 ],
 how: ['You open a fixed deposit with the bank and it marks a lien on it. That means the money is still yours and still earns interest, but you cannot take it out while the card is open. The bank then gives you a card with a limit of about 80% to 100% of the deposit.',
  'From there it is a normal credit card. You get a bill every month and you must pay it. The bank does not take the bill from your deposit. If you stop paying, it can use the deposit to recover the money, and your credit score still suffers.',
  'Kotak says it needs no income proof and no CIBIL score. Axis calls its approval guaranteed. You still need to complete KYC, and minors cannot apply.'],
 score: ['Pay the full bill on time, every month. This matters more than anything else you do with the card.', 'Use a small part of the limit. ICICI mentions 30% as a common guide. On a ₹10,000 limit that is ₹3,000, so a very small deposit can hold you back.', 'Do not use it for cash. Interest on cash usually starts on the first day.', 'After some months of clean payments, ask the bank about a card without a deposit. No bank promises one.'],
 traps: ['Your money is locked. To break the deposit you have to clear your dues and close the card first.', 'Some deposits do not count. Kotak and Axis both refuse tax-saver and sweep-in deposits.', 'The deposit rate matters too. Compare it with what other banks pay before you lock in a large amount.'],
 faqs: [['Can a student get a credit card against an FD?', 'Yes, if you are 18 or older and have the money for the deposit. Kotak 811 says it asks for no income proof.'],
  ['Can I get one with a low CIBIL score?', 'Often, yes, because the deposit covers the bank\'s risk. Kotak 811 says no CIBIL score is needed.'],
  ['Does the FD still earn interest?', 'Yes. Kotak, ICICI, IDFC FIRST and novio all say the deposit goes on earning its normal rate.'],
  ['When do I get my deposit back?', 'After you pay everything you owe and close the card. The bank then removes the lien.'],
  ['Can I use an FD from another bank?', 'Kotak says no, and the banks here ask for a deposit held with them.']],
 also: ['kiwi', 'axis-neo', 'icici-coral'],
};
