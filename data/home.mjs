// Homepage writing. Card figures here come from data/research; recheck them when a bank changes terms.
export const basics = {
 h:'How a credit card pays you, and how it charges you',
 p:['A credit card lets you spend the bank\'s money today and return it on a fixed date. Pay the whole bill by then and **you borrow for free**, often for several weeks. Shops pay a fee on each card payment, and banks pass part of that to you as cashback, points or miles.',
  'The bank earns it back from **people who pay late or pay only the minimum**, or forget about the yearly fee. So there are two sides to every card, and a good one leaves you ahead after both.'],
 ledgerIn:[['Cashback or points', '1% to 5% on most cards here, up to 10% on a few categories', '1% to 10%'],['Interest-free days', 'On HDFC cards, if you pay in full', 'Up to 50'],['Extras', 'Lounge visits, vouchers, movie and dining offers', '']],
 ledgerOut:[['Yearly fee', 'With GST, on the cards we cover', '₹0 to ₹14,750'],['Interest', 'Every month, on what you leave unpaid', 'Around 3.75%'],['Forex markup', 'When you spend abroad', '0% to 3.5%']],
};
// How we work. Every line here must match /how-we-calculate/, /authors/ and /affiliate-disclosure/.
export const method = {
 h:'How we review every card, and what we never do',
 p:['Every review here is by Ravi Patil. We begin with **the bank\'s own documents**, turn the rewards into rupees, then take away the caps and the yearly fee. What is left is the number we show you.',
  'Some links may pay us a commission if you apply. **It never changes a rating or the order of a list**, and you pay nothing extra.'],
 never:[['Places on our lists', 'Commission plays no part in the order or the ratings', 'Not for sale'],['Missing figures', 'If a bank does not publish something, we say so', 'No guessing'],['The bad points', 'Every card page says who should skip it', 'Never hidden']],
};
export const kinds = { h:'Six kinds of card, and who each one suits', items:[
 ['cashback','Cashback','Money back in rupees. The easiest kind to compare, and a sensible first card for most people.'],
 ['online-shopping','Shopping','Tied to a shop such as Amazon, Flipkart or Tata Neu. Strong at that shop and ordinary everywhere else.'],
 ['travel','Travel','Miles, low forex markup and airport perks. Worth it if you fly often or spend abroad.'],
 ['fuel','Fuel','High returns at one oil company\'s pumps, up to a monthly cap.'],
 ['lounge-access','Lounge access','Airport visits, usually after you spend a set amount in the period before.'],
 ['lifetime-free','Lifetime free','No joining or yearly fee. Good for a first card, or one you use now and then.']] };
export const bestfour = { h:'Our top picks', p:'The four highest rated of the ten cards we reviewed in depth. Pick one to jump to its full review.' };
export const ten = { h:'Ten credit cards, reviewed in depth', p:'Each suits a different kind of spender, so read this as a shortlist and not a ranking. Every review covers the good, the bad and who should walk away.' };
export const steps = { h:'From application to first reward', p:'The whole journey in six steps, with the places where people lose money.', items:[
 ['Check your credit report','Look at it before a bank does. Each credit bureau must give you one free full report a year. SBI Card says it prefers a score of 750 or more. Correct any mistakes before you apply.'],
 ['Pick one card and apply','You will need your PAN, proof of address and usually proof of income. Apply for one at a time. Several applications in a few weeks can make you look short of money.'],
 ['Set it up safely','When the card arrives, set the PIN, turn off international use until you need it, and set a limit for online payments. The bank\'s app does all three.'],
 ['Learn two dates','The statement date closes your month. The due date is when the money must reach the bank. A purchase made just after the statement date gets the longest interest-free time.'],
 ['Pay the total, not the minimum','Set up autopay for the total amount due. The minimum avoids a late fee, but interest starts on the rest, and new purchases can lose their interest-free days too.'],
 ['Collect what you earned','Some cards credit cashback without asking. Others need you to claim it. HDFC Millennia needs a request, and Tata Neu has to be claimed in the app.']] };
export const cost = { h:'What one missed bill costs', p:'Say your bill is ₹20,000 and you pay nothing for a month, on a card that charges 3.75%.', rows:[['Interest at 3.75%',750],['GST on that interest',135]], after:'That is before any late fee. A 1% card would need ₹88,500 of new spending to earn it back.' };
export const eats = { h:'Eight things that shrink your rewards', p:'The rate in the advertisement is where you start. These decide what you end up with.', items:[
 ['The monthly cap','HSBC Live+ gives 10%, but stops at ₹1,200 a month. That is ₹12,000 of spending.'],
 ['Excluded spends','Fuel, rent, wallet loads and government payments earn nothing on many cards.'],
 ['GST on the fee','A ₹999 fee is really ₹1,179. GST adds 18% to every bank charge.'],
 ['How you redeem','A Regalia Gold point is worth ₹0.65 in one place and ₹0.15 in another.'],
 ['Redemption charges','IndianOil Kotak will charge ₹99 plus GST each time from 10 January 2027.'],
 ['Forex markup','A 3.5% markup plus GST takes ₹4,130 from every ₹1 lakh you spend abroad.'],
 ['Fees on certain spends','Axis adds 1% on Flipkart Axis when utility bills reach ₹25,000 in a cycle.'],
 ['Forgetting to claim','Tata NeuCoins must be claimed within 12 months of the statement.']] };
export const choose = { h:'How to choose, in the right order', p:'Most people start with the brand. Start with your bank statement instead.', items:[
 ['Where your money goes','Add up three months of spending by type. The largest group decides the kind of card you need.'],
 ['Whether you will hit the cap','Divide the cap by the rate. A ₹1,000 cap at 5% covers ₹20,000 of spending, and what comes after that earns little or nothing.'],
 ['Whether the fee disappears','Compare your yearly spend with the waiver amount. If you will miss it by far, count the fee with GST as a cost.'],
 ['Whether you can get it','Income rules run from ₹20,000 a month for ICICI Coral to ₹36 lakh a year for IDFC FIRST Wealth. Some cards are invite-only.'],
 ['How the reward reaches you','Cash in your account is worth its full value. Points are worth only what you use them for.'],
 ['What you will really use','Leave out lounges, golf and concierge unless you can name the last time you wanted one.']] };
export const picks = { h:'Quick picks', p:'If you recognise yourself here, start with this card.', items:[
 ['I am getting my first card','sbi-simplyclick','A ₹499 fee that comes back as an Amazon gift card, and a waiver at ₹1 lakh a year.'],
 ['I do not want to pay any fee','amazon-pay-icici','No fee, no points to track and 5% on Amazon with Prime. It is invite-only, so check in your Amazon account.'],
 ['I buy everything online','sbi-cashback','5% at almost any online shop, up to ₹2,000 a month.'],
 ['I run a household','hsbc-live-plus','10% on groceries, dining and utilities, for the first ₹12,000 a month.'],
 ['I drive every day','bpcl-sbi-octane','6.25% on BPCL fuel, up to ₹10,000 of fuel a month.'],
 ['I am going abroad','idfc-first-select','No forex markup, no yearly fee, and points on what you spend there.']] };
export const better = { h:'Six ways to get more from the card you have', items:[
 ['Use two cards, not five','One for your biggest category and one for everything else. More than that and you will miss a due date or a waiver.'],
 ['Put bills where they count','Many cards pay nothing on electricity. Amazon Pay ICICI pays 2% if you pay in the Amazon app, and Airtel Axis up to 10% in the Airtel app.'],
 ['Time a big purchase','Bought the day after your statement date, a fridge can stay interest-free for more than a month.'],
 ['Watch the waiver month','A month before renewal, check how far you are from the waiver. Moving one insurance or school payment may cover it, if your bank counts that spend.'],
 ['Save points for the right use','Wait until you have enough for the best option. Small redemptions lose more to fees.'],
 ['Ask before you close','Tell the bank you plan to cancel because of the fee. Some will waive it, and asking costs nothing.']] };
export const faqs = [
 ['Which is the best credit card in India?','There is no single answer. On our example of ₹35,000 a month, HSBC Live+ leaves you with the most. Someone who mostly shops on Amazon or drives a lot will get a different result. Look at where your money goes, then use the quick picks above.'],
 ['What credit score do I need?','Banks do not publish a fixed cut-off. SBI Card says it prefers 750 or more. With no credit history, a card from your salary bank or one backed by a fixed deposit is usually easier to get.'],
 ['Does applying for a card hurt my score?','Each application leaves an enquiry on your report. One has a small effect. Several close together matter more.'],
 ['Is it bad to use my full limit?','It is not against the rules, but using most of your limit month after month can lower your score. Staying under about a third is a common rule of thumb.'],
 ['Can I use a credit card for UPI?','Yes, with a RuPay credit card linked to a UPI app. Rewards are often lower than for a normal card payment, so check the card\'s page.'],
 ['What happens if I pay only the minimum?','You avoid the late fee, but the bank charges interest on the rest, usually close to 45% a year. No reward rate comes near that.'],
 ['How do I close a card?','Use your rewards, pay the full balance and send a closure request by app, email or phone. RBI rules give the bank seven working days once dues are cleared.'],
 ['Does CreditAdvisor take money from banks?','We may earn a commission from some links. It does not change our yearly estimates or the order of cards.']];
