// Pages built for searches people make in India. Volumes are Google Ads monthly averages, read on 28 Dec 2026.
// Same shape as data/categories.mjs, plus the guide text. They are linked from the footer and /cards/, not the main menu.
export const searchPages = [
{ slug:'hdfc', nav:'HDFC cards', h1:'Best HDFC credit cards, and who each one suits', title:'Best HDFC Credit Cards: Millennia, Regalia Gold, Infinia', // best hdfc credit card, 14,800
  desc:'The best HDFC credit cards compared on yearly fee, reward caps, lounge rules and the income HDFC asks for.',
  intro:'HDFC sells cards for almost every income, so your salary settles half of this for you. Millennia is the one most people can get and use well. The others need either higher spending, a love of Tata shops or an invitation.',
  order:['hdfc-millennia','tata-neu-infinity-hdfc','hdfc-regalia-gold','hdfc-infinia-metal'],
  guide:{ h:'How to pick between HDFC cards', p:[
    'Start with the income HDFC lists. Millennia asks for more than ₹35,000 a month and an age of 21 to 40. Tata Neu Infinity asks for ₹1 lakh a month. Regalia Gold asks for ₹1.5 lakh, or ₹1 lakh if you work for the government. Infinia is by invitation and has no public figure.',
    'Next, look at how points turn into money, because HDFC uses a different value on each card. A Millennia CashPoint is worth ₹1 as statement credit. A Regalia Gold point is worth only ₹0.15 that way, but ₹0.65 on the Gold Catalogue. NeuCoins are worth ₹1, and only at Tata brands.',
    'Lounge visits are where people are most often let down. Regalia Gold gives three visits a quarter within India only if you spent ₹60,000 in the quarter before. Tata Neu Infinity asks for ₹50,000 in a quarter. Millennia has no standard visits at all.'],
   faqs:[['Which HDFC card is best for a first-time user?','Millennia, if you are between 21 and 40 and earn more than ₹35,000 a month. The ₹1,000 fee goes away once you spend ₹1 lakh in the year before renewal.'],
    ['Can I apply for the HDFC Infinia?','No. HDFC gives it by invitation. To keep it you need ₹18 lakh of card spending in a financial year, or a ₹50 lakh relationship with the bank.'],
    ['Does HDFC have a card with no foreign currency markup?','None of the four here. Regalia Gold, Infinia and Tata Neu Infinity charge 2% plus GST, and Millennia charges 3.5% plus GST.']] } },
{ slug:'sbi', nav:'SBI cards', h1:'Best SBI credit cards for shopping, fuel and films', title:'Best SBI Credit Cards: Cashback, Octane, SimplyClick, Elite', // best sbi credit card, 12,100
  desc:'The best SBI credit card for online shopping, BPCL fuel and films, with the cap, the fee and the spend that cancels it.',
  intro:'Most people comparing SBI cards should begin and end with Cashback SBI Card. Pick another only if you order from Zomato and Blinkit every week, live on Flipkart and Myntra, buy a lot of BPCL fuel, want the lowest fee, or will really use Elite for films and lounges.',
  order:['sbi-cashback','eternal-sbi','flipkart-sbi','bpcl-sbi-octane','sbi-simplyclick','sbi-elite'],
  guide:{ h:'How SBI cards differ', p:[
    'Octane, SimplyClick and Elite earn points, and four points make one rupee. So "10 points per ₹100" means 2.5% back, not 10%. The Cashback, Eternal and Flipkart cards pay in plain rupees. Cashback gives 5% at nearly any online shop. Eternal takes 10% off Zomato and District. Flipkart SBI gives 7.5% on Myntra and 5% on Flipkart, but 1% elsewhere.',
    'Each card also stops earning well at some point. Cashback stops at ₹2,000 a cycle for online spending, which is ₹40,000 of shopping. Octane stops at ₹10,000 of BPCL fuel a cycle. SimplyClick drops from 5 points to 1 on general online spending once you have earned 10,000 points in the month.',
    'Then check whether you can cancel the fee. It takes ₹1 lakh a year on SimplyClick, ₹2 lakh on Cashback, Octane and Eternal, ₹3.5 lakh on Flipkart SBI, and ₹10 lakh on Elite. Few people reach the last one, so treat Elite as a card you pay for every year.'],
   faqs:[['Is SimplyClick or Cashback SBI Card better?','Cashback, for most people. It pays 5% at almost any online shop, while SimplyClick pays about 2.5% at its partners and 1.25% at other online shops. SimplyClick costs ₹500 less a year before GST.'],
    ['Which SBI card gives lounge access?','Elite gives two visits a quarter in India and six a year abroad. BPCL Octane gives four a year in India. Cashback, Eternal, Flipkart SBI and SimplyClick give none.'],
    ['What changed on SBI cards in December 2026?','From 1 December 2026 SBI charges 1% on fuel if you spend more than ₹50,000 on it in a cycle, and 1% on each transport payment above ₹30,000.']] } },
{ slug:'icici', nav:'ICICI cards', h1:'Best ICICI credit cards, from free to premium', title:'Best ICICI Credit Cards: Amazon Pay, HPCL, Sapphiro', // best icici credit card, 9,900
  desc:'The best ICICI credit card for Amazon, HPCL fuel or a first card, with fees, limits and income needed.',
  intro:'We cover four ICICI cards. One is free for life, two cost ₹500 a year, and Sapphiro costs ₹6,500 to join. For most people the free one is also the most rewarding.',
  order:['amazon-pay-icici','hpcl-icici-super-saver','icici-coral','icici-sapphiro'],
  guide:{ h:'Which ICICI card fits you', p:[
    'If you pay for Amazon Prime, the Amazon Pay card is the clear choice: 5% on Amazon with no cap and no fee. Without Prime it pays 3%. ICICI now describes the card as invite-only, so check whether you see an offer before planning around it.',
    'The HPCL card looks modest and does its best work off the forecourt. It pays 4% on HPCL fuel up to ₹200 a month, which you reach at ₹5,000 of fuel. It also pays 5% on groceries and bills, but that part ends at 400 points a cycle, or about ₹2,000 of spending.',
    'Coral is a card to get approved for, not one to earn from. ICICI lists a salary of ₹20,000 a month for it. The bank does not publish what a Coral point is worth, so our yearly figure for it uses an outside estimate of ₹0.25.','Sapphiro is for people who fly. It gives four domestic lounge visits a quarter once you spend ₹75,000 in the quarter before, and two a year abroad. The points are no better than average, so judge it on the lounges and on whether you would use the welcome vouchers.'],
   faqs:[['Which ICICI credit card is lifetime free?','Amazon Pay ICICI has no joining fee and no yearly fee.'],
    ['Do these cards give airport lounge visits?','Coral and HPCL Super Saver give one visit a quarter in India if you spent ₹75,000 in the quarter before. Sapphiro gives four under the same rule, plus two a year abroad. Amazon Pay ICICI gives none.'],
    ['Which one is best for spending abroad?','Amazon Pay ICICI has the lowest markup of the four at 1.99% plus GST, but purchases abroad earn nothing on it.']] } },
{ slug:'axis', nav:'Axis cards', h1:'Best Axis Bank credit cards you can still apply for', title:'Best Axis Bank Credit Cards: Flipkart, Horizon, My Zone', // best axis bank credit card, 8,100
  desc:'The best Axis Bank credit card for shopping, flights or Airtel bills, and why Ace and Atlas are missing from the list.',
  intro:'Older lists still put Ace and Atlas first. Axis Bank no longer shows an Apply link for either on its own card list, so we leave them out. These are the ones we would look at now.',
  order:['flipkart-axis','axis-horizon','axis-my-zone','airtel-axis','axis-neo'],
  guide:{ h:'How to choose an Axis card', p:[
    'Each of these is built around one habit. Flipkart Axis is for Myntra and Flipkart orders, Horizon is for flights and lounges, and Airtel Axis is for a home that already pays Airtel every month. Outside that habit, both cashback cards fall to 1%.','My Zone and Neo work differently. They are cheap cards that live on coupons: Swiggy and film tickets on My Zone, Zomato and Blinkit on Neo. Axis offers both free for life through some links, so check the fee before you apply. Their points are worth 0.4% and 0.1%, so use them for the offers and little else.',
    'Read the caps before the rates. Flipkart Axis allows ₹4,000 of cashback a quarter on each of Flipkart, Myntra and Cleartrip. Airtel Axis advertises 25% on Airtel bills, but limits it to twice the 1% cashback you earned elsewhere that month. With ₹10,000 of other spending, the most you can get on Airtel bills is ₹200.',
    'Horizon has no fee waiver, so you pay ₹3,000 plus GST each year whatever you spend. It gives six or eight lounge visits a quarter in India, depending on whether yours is a Mastercard or a Visa.'],
   faqs:[['Can I still get the Axis Ace or Atlas card?','We could not find an Apply link for either on Axis Bank\'s card list, and other sites report that new applications have stopped. We have not found a closing notice from Axis itself.'],
    ['Which Axis card has lounge access?','Horizon, both in India and abroad. My Zone gives one domestic visit a quarter if you spent ₹50,000 in the previous three months. Flipkart Axis and Airtel Axis have both lost their free visits, and Neo has none.'],
    ['Do I need a minimum income?','Axis does not state one for these five cards. The age limit is 18 to 70 and you must live in India.']] } },
{ slug:'rupay', nav:'RuPay and UPI', h1:'Best RuPay credit cards for paying by UPI', title:'Best RuPay Credit Card for UPI: Rewards and Limits', // best rupay credit card, 8,100; rupay credit card, 49,500
  desc:'Find the best RuPay credit card for UPI payments, what each earns when you scan and pay, and which ones pay nothing on UPI fuel.',
  intro:'A RuPay credit card can be linked to a UPI app and used to scan and pay at shops. Rewards on those payments are usually lower than the headline rate, so we put the cards with a published UPI reward first.',
  order:['kiwi','tata-neu-infinity-hdfc','cheq-au','eternal-sbi','scapia-federal','ixigo-au','yes-novio','yes-pop-club','indianoil-kotak','bpcl-sbi-octane','hpcl-icici-super-saver','airtel-axis','icici-coral'],
  guide:{ h:'Using a RuPay credit card on UPI', p:[
    'You add the card to a UPI app, set a PIN and scan the shop\'s code as usual. The money comes from your credit limit instead of your bank account. It works for payments to shops and businesses only. You cannot send money to a friend or pay another card\'s bill this way.',
    'These cards publish a reward for UPI. Kiwi pays 1.5% when you scan a code in its own app, up to 1% of your credit limit a month. Tata Neu Infinity also pays 1.5% if you use a Tata Neu UPI ID, up to 500 NeuCoins a month, which is about ₹33,000 of payments. With any other UPI ID it pays 0.5%. Scapia pays about 1% on payments of ₹500 or more. ixigo AU gives 5 points per ₹200, though the bank does not publish what a point is worth. IndianOil Kotak pays 0.5%.',
    'Four newer cards also earn on UPI. CheQ AU pays up to 1.25% in points, or more at its partner brands, but only through the CheQ app. The RuPay version of Eternal SBI Card pays 1% cashback. YES BANK novio and POP-CLUB pay in coins with no confirmed cash value.',
    'Fuel is the trap. IndianOil Kotak drops from 4% to 0.5% when you pay for fuel by UPI, and BPCL Octane pays nothing. Swipe or tap the card at the pump instead.',
    'IDFC FIRST Wealth is a Visa card, but it can come with a linked digital RuPay card for UPI. That earns 1 point per ₹200 on payments up to ₹2,000 and 3 points above that, at ₹0.25 a point.'],
   faqs:[['Is there a charge for paying by UPI with a RuPay credit card?','NPCI says people paying by UPI are not charged. Any fee on larger payments is paid by the merchant. A shop may still refuse credit cards on UPI because of that fee.'],
    ['Can I use a Visa or Mastercard credit card on UPI?','Not by linking it to a UPI app. Among credit cards, that link works with RuPay. Some banks give you a separate RuPay card alongside your Visa for this purpose.'],
    ['Which RuPay credit card is lifetime free?','Kiwi, Scapia, CheQ AU, YES BANK novio and ixigo AU have no joining fee and no yearly fee. AU calls its offer a limited period one.'],
    ['Will a RuPay card work abroad?','Do not count on it. ixigo AU, for example, says its RuPay version is for use in India. For trips, choose the Visa version.']] } },
{ slug:'zero-forex', nav:'Zero forex markup', h1:'Zero forex markup credit cards that are free for life', title:'Zero Forex Markup Credit Cards in India With No Yearly Fee', // zero forex markup credit card, 5,400; zero forex credit card, 1,900
  desc:'Every zero forex markup credit card we cover, who can get it, and which ones still earn rewards on spending abroad.',
  intro:'Many Indian credit cards add 3.5% plus GST to anything you buy in another currency. These four add nothing, and none of them has a yearly fee. What separates them is the income they ask for and whether they reward you abroad.',
  order:['idfc-first-select','idfc-first-wealth','scapia-federal','ixigo-au'],
  guide:{ h:'What zero markup saves, and what to check', p:[
    'On ₹1 lakh spent abroad, a card that charges 3.5% plus GST costs you ₹4,130 on top. At 2% plus GST it is ₹2,360. On any card here it is nothing. The same markup applies when you pay a foreign website from home, so subscriptions and app purchases count too.',
    'Only the two IDFC FIRST cards also reward foreign spending, at 10 points per ₹200, or 1.25%. IDFC made the markup zero on all its cards in September 2026. Select asks for an income of ₹12 lakh a year and Wealth asks for ₹36 lakh. Scapia and ixigo AU charge no markup but pay no rewards on foreign purchases.',
    'Watch the card machine when you travel. If it offers to charge you in rupees, say no and choose the local currency. Paying in rupees lets the shop\'s bank set its own exchange rate, and your zero markup no longer helps.'],
   faqs:[['Which zero forex card is easiest to get?','Scapia and ixigo AU do not publish a minimum income. Both ask for an age of 21 or more if you are salaried and 25 if you are self-employed.'],
    ['Do these cards give lounge visits abroad?','IDFC FIRST Wealth gives one a quarter after ₹20,000 of spending in the previous month. ixigo AU gives one a year, on the Visa version. Select and Scapia list none.'],
    ['Is cash withdrawal abroad free too?','No. Taking cash on any credit card starts interest from the first day, and a cash advance fee is common. Carry a debit or forex card for cash.']] } },
];
