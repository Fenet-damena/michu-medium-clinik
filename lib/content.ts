// All website text. Each entry is [English, Amharic, Afaan Oromoo].
export type Lang = 'en' | 'am' | 'om'
export type PageId = 'home' | 'about' | 'services' | 'appointment' | 'contact'
export const LANGS: { id: Lang; name: string }[] = [
  { id: 'en', name: 'English' },
  { id: 'am', name: 'አማርኛ' },
  { id: 'om', name: 'Afaan Oromoo' },
]
export const PAGES: PageId[] = ['home', 'about', 'services', 'appointment', 'contact']
export const PHONE = '+251916182828'
/** The doctor's own Telegram, where appointment requests go. The public group is separate. */
export const BOOKING_TELEGRAM = 'drsegniObgyne'
export const DEV_PHONE = '0966217113'

const T = {
sendNote: ['Your message is written for you. Press Send in the app to finish.','መልዕክቱ ተዘጋጅቶልዎታል። ለመጨረስ በመተግበሪያው ላይ «ላክ» የሚለውን ይጫኑ።','Ergaan keessan ni qophaa’a. Xumuruuf appii keessatti “Ergi” tuqaa.'],
sendH: ['How do you want to send it?','በምን መላክ ይፈልጋሉ?','Maaliin erguu barbaaddu?'], viaTg: ['Send on Telegram','በቴሌግራም ይላኩ','Telegramiin ergaa'], viaSms: ['Send by SMS','በSMS ይላኩ','SMSiin ergaa'],
devBy: ['Website developed by','የድረ-ገጹ አበልጻጊ፦','Qopheessaa weebsaayitii:'], devName: ['LumaCrest','LumaCrest','LumaCrest'],
skip: ['Skip to content','ወደ ይዘቱ ይሂዱ','Gara qabiyyeetti darbaa'], langLabel: ['Language','ቋንቋ','Afaan'], again: ['Edit the request','ጥያቄውን ያስተካክሉ','Gaaffii sirreessaa'],
brand: ['Michu Medium Clinic','ሚቹ መካከለኛ ክሊኒክ','Kilinika Giddu-galeessa Michuu'],
menu: ['Menu','ማውጫ','Baafata'], call: ['Call','ይደውሉ','Bilbilaa'], callNum: ['Call 0916182828','ይደውሉ 0916182828','Bilbilaa 0916182828'],
navHome: ['Home','መነሻ','Fuula jalqabaa'], navAbout: ['About','ስለ እኛ','Waa’ee keenya'], navServices: ['Services','አገልግሎቶች','Tajaajiloota'], navBook: ['Appointment','ቀጠሮ','Beellama'], navContact: ['Contact','ያግኙን','Nu quunnamaa'],
tagline: ['Trusted OB/GYN care for every woman','ለእያንዳንዷ ሴት የሚታመን የማህፀንና ጽንስ ሕክምና','Yaala ulfaa fi gadameessaa amanamaa dubartii hundaaf'],
heroText: ['Professional, affordable obstetrics and gynecology services with compassion and expertise.','በርህራሄ እና በሙያዊ ብቃት የሚሰጥ፣ ተመጣጣኝ ዋጋ ያለው የማህፀንና ጽንስ ሕክምና።','Tajaajila fayyaa ulfaa fi gadameessaa ogummaa fi garaa laafinaan, gatii madaalawaan kennamu.'],
emerg: ['Available 24/7 for emergencies','ለድንገተኛ ሕክምና በቀን 24 ሰዓት፣ በሳምንት 7 ቀን እንገኛለን','Yaala ariifachiisaaf guyyaatti sa’aatii 24, torbanitti guyyaa 7 ni argamna'],
book: ['Book appointment','ቀጠሮ ይያዙ','Beellama qabadhaa'], findUs: ['Find us','አድራሻችን','Teessoo keenya'],
doctor: ['Dr. Segni Feyisa','ዶ/ር ሰኚ ፈይሳ','Dr. Segni Feyisa'], role: ['OB/GYN specialist','የማህፀንና ጽንስ ስፔሻሊስት ሐኪም','Ispeeshaalistii fayyaa ulfaa fi gadameessaa'],
welcomeH: ['Welcome to Michu Medium Clinic','ወደ ሚቹ መካከለኛ ክሊኒክ እንኳን ደህና መጡ','Baga gara Kilinika Giddu-galeessa Michuu nagaan dhuftan'],
welcome: ['We are dedicated to providing comprehensive women’s health services with a focus on obstetrics and gynecology. Our experienced team, led by Dr. Segni, is committed to delivering safe, professional, and compassionate care to every woman who walks through our doors.','በማህፀንና ጽንስ ሕክምና ላይ በማተኮር የተሟላ የሴቶች ጤና አገልግሎት እንሰጣለን። በዶ/ር ሰኚ የሚመራው ልምድ ያለው ቡድናችን ወደ ክሊኒካችን ለምትመጣ ለእያንዳንዷ ሴት ደህንነቱ የተጠበቀ፣ ሙያዊ እና ርህራሄ የተሞላ እንክብካቤ ለመስጠት ቁርጠኛ ነው።','Fayyaa ulfaa fi gadameessaa irratti xiyyeeffachuun tajaajila fayyaa dubartootaa guutuu ni kennina. Gareen keenya muuxannoo qabu, kan Dr. Segni’n hogganamu, dubartii gara keenya dhuftu hundaaf kunuunsa nageenya qabu, ogummaa fi garaa laafina of keessaa qabu kennuuf kutataadha.'],
svcH: ['Our services','አገልግሎቶቻችን','Tajaajiloota keenya'], svcSub: ['Complete OB/GYN care for every stage of your life','ለእያንዳንዱ የሕይወትዎ ደረጃ የተሟላ የማህፀንና ጽንስ ሕክምና','Sadarkaa jireenya keessanii hundaaf yaala ulfaa fi gadameessaa guutuu'],
svcPageSub: ['Comprehensive OB/GYN services tailored to meet your healthcare needs at every stage of life','በእያንዳንዱ የሕይወትዎ ደረጃ ለጤና ፍላጎትዎ የሚስማማ የተሟላ የማህፀንና ጽንስ ሕክምና አገልግሎት','Sadarkaa jireenyaa hundatti fedhii fayyaa keessaniif kan mijatu, tajaajila fayyaa ulfaa fi gadameessaa guutuu'],
viewAll: ['View all services','ሁሉንም አገልግሎቶች ይመልከቱ','Tajaajila hunda ilaalaa'],
whyH: ['Why choose us','ለምን እኛን ይመርጣሉ?','Maaliif nu filattu?'], whySub: ['Your health and comfort are our top priorities','ለጤናዎ እና ለምቾትዎ ቅድሚያ እንሰጣለን','Fayyaa fi mijataa’ina keessaniif dursa ni kennina'],
ctaH: ['Ready to book your visit?','ቀጠሮ ለመያዝ ዝግጁ ነዎት?','Beellama qabachuuf qophiidhaa?'], cta: ['Take the first step towards better health. Our team is ready to provide you with the best care.','ወደ ተሻለ ጤና የመጀመሪያውን እርምጃ ይውሰዱ። ቡድናችን ምርጥ እንክብካቤ ሊሰጥዎ ዝግጁ ነው።','Fayyaa fooyya’aaf tarkaanfii jalqabaa fudhadhaa. Gareen keenya kunuunsa hunda caalu isiniif kennuuf qophiidha.'],
aboutH: ['About Michu Medium Clinic','ስለ ሚቹ መካከለኛ ክሊኒክ','Waa’ee Kilinika Giddu-galeessa Michuu'], aboutSub: ['Dedicated to women’s health through every stage of life','በእያንዳንዱ የሕይወት ደረጃ ለሴቶች ጤና የቆመ','Sadarkaa jireenyaa hundatti fayyaa dubartootaaf kan dhaabbate'],
aboutIntro: ['Michu Medium Clinic was founded with a singular mission: to support women’s health through every stage of life. We understand that women’s healthcare requires not just medical expertise, but also compassion, privacy, and understanding.','ሚቹ መካከለኛ ክሊኒክ የተመሠረተው በአንድ ዓላማ ነው፦ በእያንዳንዱ የሕይወት ደረጃ የሴቶችን ጤና መደገፍ። የሴቶች ጤና አጠባበቅ የሕክምና ዕውቀት ብቻ ሳይሆን ርህራሄን፣ ምስጢር መጠበቅን እና መረዳትንም እንደሚጠይቅ እናውቃለን።','Kilinikni Giddu-galeessi Michuu kaayyoo tokkoof hundaa’e: sadarkaa jireenyaa hundatti fayyaa dubartootaa deeggaruu. Kunuunsi fayyaa dubartootaa ogummaa yaalaa qofa osoo hin taane, garaa laafina, iccitii eeguu fi hubannaa akka barbaadu ni beekna.'],
missionH: ['Our mission','ተልዕኳችን','Ergama keenya'], mission: ['To provide professional, affordable, and accessible OB/GYN services to all women, ensuring they receive the highest quality care in a safe and supportive environment.','ለሁሉም ሴቶች ሙያዊ፣ ተመጣጣኝ ዋጋ ያለው እና ተደራሽ የማህፀንና ጽንስ ሕክምና መስጠት፤ ደህንነቱ በተጠበቀ እና ደጋፊ በሆነ አካባቢ ከፍተኛ ጥራት ያለው እንክብካቤ እንዲያገኙ ማድረግ።','Dubartoota hundaaf tajaajila fayyaa ulfaa fi gadameessaa ogummaa qabu, gatiin isaa madaalawaa fi dhaqqabamaa ta’e kennuu; naannoo nageenya qabuu fi deeggaraa keessatti kunuunsa qulqullina olaanaa akka argatan mirkaneessuu.'],
visionH: ['Our vision','ራዕያችን','Mul’ata keenya'], vision: ['To become the most trusted women’s health center in our community, known for excellence in obstetrics and gynecology care, where every woman feels valued, respected, and empowered.','በማህበረሰባችን ውስጥ በማህፀንና ጽንስ ሕክምና የላቀ ጥራት የሚታወቅ፣ እጅግ የሚታመን የሴቶች ጤና ማዕከል መሆን፤ እያንዳንዷ ሴት ዋጋ እንደተሰጣት፣ እንደተከበረች እና አቅም እንዳላት የሚሰማት ቦታ መሆን።','Hawaasa keenya keessatti giddu-gala fayyaa dubartootaa hunda caalaa amanamaa, yaala ulfaa fi gadameessaa olaanaadhaan beekamu ta’uu; bakka dubartiin hundi kabajni, gatii fi humni itti dhaga’amu ta’uu.'],
valuesH: ['Our values','እሴቶቻችን','Duudhaalee keenya'], meetH: ['Meet our specialist','ስፔሻሊስት ሐኪማችንን ይተዋወቁ','Ispeeshaalistii keenya wal baraa'],
bio1: ['Dr. Segni is a highly experienced obstetrician and gynecologist dedicated to providing exceptional care to women. With years of specialized training and practice in women’s health, Dr. Segni brings expertise in all aspects of obstetrics and gynecology.','ዶ/ር ሰኚ ለሴቶች የላቀ እንክብካቤ ለመስጠት የቆሙ፣ ከፍተኛ ልምድ ያላቸው የማህፀንና ጽንስ ሐኪም ናቸው። በሴቶች ጤና ላይ ባካበቱት የዓመታት ልዩ ሥልጠና እና ሥራ፣ በሁሉም የማህፀንና ጽንስ ሕክምና ዘርፎች ሙያዊ ዕውቀት አላቸው።','Dr. Segni ogeessa fayyaa ulfaa fi gadameessaa muuxannoo olaanaa qabu, kan dubartootaaf kunuunsa addaa kennuuf of kenneedha. Fayyaa dubartootaa irratti leenjii addaa fi hojii waggoota hedduutiin, damee fayyaa ulfaa fi gadameessaa hunda irratti ogummaa qaba.'],
expH: ['Areas of expertise','የሙያ ዘርፎች','Dameelee ogummaa'],
bio2: ['Dr. Segni is committed to creating a comfortable and supportive environment for all patients, ensuring that each woman receives personalized, comprehensive care tailored to her unique needs.','ዶ/ር ሰኚ ለሁሉም ታካሚዎች ምቹ እና ደጋፊ ሁኔታ ለመፍጠር ቁርጠኛ ናቸው፤ እያንዳንዷ ሴት ለራሷ ፍላጎት የሚስማማ የተሟላ እንክብካቤ እንድታገኝ ያደርጋሉ።','Dr. Segni dhukkubsattoota hundaaf haala mijataa fi deeggaraa uumuuf kutataadha; dubartiin hundi kunuunsa guutuu fedhii ishee dhuunfaatiif mijatu akka argattu ni mirkaneessa.'],
bookH: ['Book an appointment','ቀጠሮ ይያዙ','Beellama qabadhaa'], bookSub: ['Fill out the form below and we’ll contact you to confirm your appointment','ከታች ያለውን ቅጽ ይሙሉ፤ ቀጠሮዎን ለማረጋገጥ እናገኝዎታለን','Unka armaan gadii guutaa; beellama keessan mirkaneessuuf isin quunnamna'],
formH: ['Appointment request form','የቀጠሮ መጠየቂያ ቅጽ','Unka gaaffii beellamaa'], formSub: ['Please provide your information and preferred appointment details','እባክዎ መረጃዎን እና የሚመርጡትን የቀጠሮ ጊዜ ያስገቡ','Maaloo odeeffannoo keessanii fi yeroo beellamaa filattan galchaa'],
fName: ['Full name','ሙሉ ስም','Maqaa guutuu'], fPhone: ['Phone number','ስልክ ቁጥር','Lakkoofsa bilbilaa'], fDate: ['Preferred date','የሚመርጡት ቀን','Guyyaa filattan'], fTime: ['Preferred time','የሚመርጡት ሰዓት','Sa’aatii filattan'], fService: ['Service needed','የሚፈልጉት አገልግሎት','Tajaajila barbaaddan'], fSelect: ['Select a service','አገልግሎት ይምረጡ','Tajaajila filadhaa'], fMsg: ['Additional message (optional)','ተጨማሪ መልዕክት (ካለዎት)','Ergaa dabalataa (yoo qabaattan)'],
fErr: ['Fill in every field marked with *.','በ * ምልክት የተደረገባቸውን ሁሉ ይሙሉ።','Bakkeewwan mallattoo * qaban hunda guutaa.'], fDone: ['Press Send in your message app to finish. If it didn’t open, call 0916182828.','ለመጨረስ በመልዕክት መተግበሪያዎ ላይ «ላክ» ይጫኑ። ካልተከፈተ ወደ 0916182828 ይደውሉ።','Xumuruuf appii ergaa keessan keessatti “Ergi” tuqaa. Yoo hin banamne, 0916182828 bilbilaa.'],
contactH: ['Contact us','ያግኙን','Nu quunnamaa'], contactSub: ['Get in touch with us for appointments, inquiries, or any questions you may have','ለቀጠሮ፣ ለመረጃ ወይም ለማንኛውም ጥያቄ ያግኙን','Beellamaaf, odeeffannoof yookaan gaaffii kamiifuu nu quunnamaa'],
addrH: ['Clinic address','የክሊኒኩ አድራሻ','Teessoo kilinikaa'], addr: ['Nagelle Arsi 03, Wuha Limat','ነገሌ አርሲ 03፣ ውሃ ልማት','Nageellee Arsii 03, Wuha Limat'], addr2: ['Nagelle Arsi, Ethiopia','ነገሌ አርሲ፣ ኢትዮጵያ','Nageellee Arsii, Itoophiyaa'], parking: ['Easy access with parking available','በቀላሉ የሚደረስበት፣ የመኪና ማቆሚያ ያለው','Salphaatti kan dhaqqabamu, bakka konkolaataa dhaabaa qaba'], map: ['Open in Google Maps','በGoogle Maps ይክፈቱ','Google Maps irratti banaa'],
phoneH: ['Phone numbers','ስልክ ቁጥሮች','Lakkoofsa bilbilaa'], emergNum: ['Emergency: 0916182828','ለድንገተኛ፦ 0916182828','Ariifachiisaaf: 0916182828'], 
hoursH: ['Opening hours','የሥራ ሰዓት','Sa’aatii hojii'], h1: ['Mon – Fri: 8:00 AM – 6:00 PM','ከሰኞ እስከ ዓርብ፦ ከጠዋቱ 2:00 እስከ ምሽቱ 12:00','Wiixata – Jimaata: ganama 2:00 – galgala 12:00'], h2: ['Saturday: 9:00 AM – 3:00 PM','ቅዳሜ፦ ከጠዋቱ 3:00 እስከ ቀኑ 9:00','Sanbata: ganama 3:00 – waaree booda 9:00'], h3: ['Sunday: emergency only','እሑድ፦ ለድንገተኛ ሕክምና ብቻ','Dilbata: yaala ariifachiisaa qofa'],
joinTg: ['Join our Telegram group','የቴሌግራም ግሩፓችንን ይቀላቀሉ','Garee Telegram keenyatti makamaa'],
connectH: ['Connect with us','ከእኛ ጋር ይገናኙ','Nu waliin walitti hidhamaa'], connect: ['Join us on Telegram for health tips, updates, and announcements','ለጤና ምክሮች፣ ለአዳዲስ መረጃዎች እና ማስታወቂያዎች በቴሌግራም ይከተሉን','Gorsa fayyaa, odeeffannoo haaraa fi beeksisaaf Telegram irratti nu hordofaa'],
quick: ['Quick links','ፈጣን ማገናኛዎች','Geessituu saffisaa'], infoH: ['Contact info','የመገናኛ መረጃ','Odeeffannoo quunnamtii'], follow: ['Follow us','ይከተሉን','Nu hordofaa'], rights: ['All rights reserved.','መብቱ በሕግ የተጠበቀ ነው።','Mirgi hundi seeraan eegamaadha.']
};
const WHY = [
[['Experienced OB/GYN professionals','ልምድ ያላቸው የማህፀንና ጽንስ ባለሙያዎች','Ogeeyyii fayyaa ulfaa fi gadameessaa muuxannoo qaban'],['Dr. Segni and qualified medical team','ዶ/ር ሰኚ እና ብቁ የሕክምና ቡድን','Dr. Segni fi garee yaalaa gahumsa qabu']],
[['Safe and confidential care','ደህንነቱ የተጠበቀ እና ምስጢራዊ ሕክምና','Yaala nageenya fi iccitii qabu'],['Your privacy is our priority','ምስጢርዎን መጠበቅ ቅድሚያ የምንሰጠው ነው','Iccitii keessan eeguun dursa keenya']],
[['Modern equipment','ዘመናዊ መሣሪያዎች','Meeshaalee ammayyaa'],['Latest diagnostic and treatment tools','የቅርብ ጊዜ የምርመራ እና የሕክምና መሣሪያዎች','Meeshaalee qorannoo fi yaalaa yeroo ammaa']],
[['Friendly and supportive staff','ተግባቢ እና ደጋፊ ሠራተኞች','Hojjettoota simannaa gaarii fi deeggarsa kennan'],['Compassionate care every step','በእያንዳንዱ እርምጃ ርህራሄ ያለው እንክብካቤ','Tarkaanfii hundatti kunuunsa garaa laafinaa']]];
const VALUES = [
[['Compassion','ርህራሄ','Garaa laafina'],['We treat every patient with kindness and understanding','እያንዳንዱን ታካሚ በደግነት እና በመረዳት እናስተናግዳለን','Dhukkubsataa hunda gaarummaa fi hubannaan keessummeessina']],
[['Privacy','ምስጢር መጠበቅ','Iccitii eeguu'],['Your information is always kept confidential and secure','መረጃዎ ሁልጊዜ በምስጢር እና በጥንቃቄ ይጠበቃል','Odeeffannoon keessan yeroo hunda iccitii fi nageenyaan eegama']],
[['Professionalism','ሙያዊነት','Ogummaa'],['High standards of medical excellence in all we do','በምንሠራው ሁሉ ከፍተኛ የሕክምና ጥራት ደረጃ','Hojii keenya hunda keessatti sadarkaa yaalaa olaanaa']],
[['Respect','አክብሮት','Kabaja'],['We honor your choices and dignity at all times','ምርጫዎን እና ክብርዎን ሁልጊዜ እናከብራለን','Filannoo fi ulfina keessan yeroo hunda ni kabajna']]];
const EXPERT = [['Prenatal and antenatal care','የእርግዝና እና የቅድመ ወሊድ ክትትል','Hordoffii ulfaa fi da’umsa duraa'],['Safe delivery procedures','ደህንነቱ የተጠበቀ ወሊድ','Da’umsa nageenya qabu'],['Gynecological consultations and treatments','የማህፀን ሕክምና ምክክር እና ሕክምና','Gorsaa fi yaala gadameessaa'],['Family planning services','የቤተሰብ ዕቅድ አገልግሎት','Tajaajila karoora maatii'],['Fertility assessment and counseling','የመውለድ ችሎታ ምርመራ እና ምክር','Qorannoo fi gorsa dandeettii da’uu'],['Postnatal care','የድኅረ ወሊድ እንክብካቤ','Kunuunsa da’umsa boodaa']];
const STEPS = [['Fill out the form','ቅጹን ይሙሉ','Unka guutaa'],['We’ll call to confirm','ለማረጋገጥ እንደውላለን','Mirkaneessuuf ni bilbilla'],['Visit the clinic','ወደ ክሊኒኩ ይምጡ','Gara kilinikaa kottaa']];
const S: { id: string; icon: string; name: string[]; short?: string[]; full?: string[]; desc: string[]; items: string[][] }[] = [
{ id: 'antenatal', icon: 'M20 6a6 6 0 1 0 .1 0M20 18C15 24 15 32 18 42M20 18C33 20 38 28 33 34C30 37 26 37 25 42',
name: ['Antenatal care','የቅድመ ወሊድ ክትትል','Hordoffii da’umsa duraa'], short: ['Comprehensive pregnancy monitoring and care','የተሟላ የእርግዝና ክትትል እና እንክብካቤ','Hordoffii fi kunuunsa ulfaa guutuu'],
full: ['Antenatal care (pregnancy follow-up)','የቅድመ ወሊድ (የእርግዝና) ክትትል','Hordoffii da’umsa duraa (hordoffii ulfaa)'], desc: ['Comprehensive pregnancy monitoring to ensure the health of both mother and baby.','የእናትን እና የልጅን ጤና ለማረጋገጥ የሚደረግ የተሟላ የእርግዝና ክትትል።','Fayyaa haadhaa fi daa’imaa mirkaneessuuf hordoffii ulfaa guutuu.'],
items: [['Regular checkups throughout pregnancy','በእርግዝና ጊዜ ሁሉ መደበኛ ምርመራ','Yeroo ulfaa guutuu qorannoo idilee'],['Fetal development monitoring','የጽንስ ዕድገት ክትትል','Hordoffii guddina daa’ima garaa keessaa'],['Nutrition and lifestyle advice','የአመጋገብ እና የአኗኗር ምክር','Gorsa nyaataa fi haala jireenyaa'],['Health screenings and tests','የጤና ምርመራዎች','Qorannoo fayyaa adda addaa'],['Education and birth preparation','ትምህርት እና ለወሊድ ዝግጅት','Barnootaa fi qophii da’umsaa']] },
{ id: 'delivery', icon: 'M24 6a7 7 0 1 0 .1 0M14 25C18 21 30 21 34 25C37 33 31 40 24 42C17 40 11 33 14 25M15 29C21 34 27 36 33 34',
name: ['Delivery services','የወሊድ አገልግሎት','Tajaajila da’umsaa'], short: ['Safe delivery with emergency support','ደህንነቱ የተጠበቀ ወሊድ ከድንገተኛ ሕክምና ድጋፍ ጋር','Da’umsa nageenya qabu, deeggarsa ariifachiisaa waliin'],
desc: ['Safe and supportive delivery care with experienced medical professionals.','ልምድ ባላቸው የሕክምና ባለሙያዎች የሚሰጥ ደህንነቱ የተጠበቀ የወሊድ እንክብካቤ።','Kunuunsa da’umsaa nageenya qabu, ogeeyyii yaalaa muuxannoo qabaniin.'],
items: [['Normal delivery services','መደበኛ የወሊድ አገልግሎት','Tajaajila da’umsa idilee'],['Emergency delivery support','ለድንገተኛ ወሊድ ድጋፍ','Deeggarsa da’umsa ariifachiisaa'],['Pain management options','የሕመም ማስታገሻ አማራጮች','Filannoowwan dhukkubbii hir’isan'],['Continuous monitoring during labor','በምጥ ጊዜ ተከታታይ ክትትል','Yeroo ciniinsuu hordoffii walitti fufaa'],['Immediate postnatal care','ከወሊድ በኋላ ወዲያውኑ የሚሰጥ እንክብካቤ','Kunuunsa battalaa da’umsa boodaa']] },
{ id: 'gynecology', icon: 'M24 6a11 11 0 1 0 .1 0M24 28V42M17 35H31',
name: ['Gynecology','የማህፀን ሕክምና','Yaala gadameessaa'], short: ['Complete women’s health services','የተሟላ የሴቶች ጤና አገልግሎት','Tajaajila fayyaa dubartootaa guutuu'],
full: ['Gynecology consultation','የማህፀን ሕክምና ምክክር','Gorsa yaala gadameessaa'], desc: ['Complete women’s health services addressing various gynecological concerns.','ለተለያዩ የማህፀን ጤና ችግሮች የተሟላ የሴቶች ጤና አገልግሎት።','Rakkoolee gadameessaa adda addaatiif tajaajila fayyaa dubartootaa guutuu.'],
items: [['Menstrual problems and irregularities','የወር አበባ ችግሮች እና መዛባት','Rakkoo fi jeequmsa laguu'],['Infection diagnosis and treatment','የኢንፌክሽን ምርመራ እና ሕክምና','Qorannoo fi yaala infeekshinii'],['Reproductive health assessments','የሥነ ተዋልዶ ጤና ምርመራ','Qorannoo fayyaa walhormaataa'],['Preventive care and screenings','የመከላከያ ሕክምና እና ቅድመ ምርመራ','Yaala ittisaa fi qorannoo dursaa'],['Treatment of gynecological conditions','የማህፀን ሕመሞች ሕክምና','Yaala dhukkuboota gadameessaa']] },
{ id: 'family', icon: 'M24 41V22M24 25C24 16 17 11 9 11C9 20 15 26 24 25M24 21C24 12 31 7 39 7C39 16 33 22 24 21',
name: ['Family planning','የቤተሰብ ዕቅድ','Karoora maatii'], short: ['Professional counseling and services','ሙያዊ ምክር እና አገልግሎት','Gorsaa fi tajaajila ogummaa'],
full: ['Family planning services','የቤተሰብ ዕቅድ አገልግሎት','Tajaajila karoora maatii'], desc: ['Professional guidance and services for family planning needs.','ለቤተሰብ ዕቅድ ፍላጎቶች ሙያዊ ምክር እና አገልግሎት።','Fedhii karoora maatiitiif qajeelfamaa fi tajaajila ogummaa.'],
items: [['Contraceptive pills','የእርግዝና መከላከያ እንክብሎች','Kiniinii ittisa ulfaa'],['Contraceptive implants','በክንድ የሚቀበር የእርግዝና መከላከያ (ኢምፕላንት)','Ittisa ulfaa irree keessa kaa’amu (impilaantii)'],['IUD (intrauterine device)','በማህፀን ውስጥ የሚቀመጥ መከላከያ (ሉፕ)','Ittisa ulfaa gadameessa keessa kaa’amu (IUD)'],['Family planning counseling','የቤተሰብ ዕቅድ ምክር','Gorsa karoora maatii'],['Long-term planning support','ለረጅም ጊዜ ዕቅድ ድጋፍ','Deeggarsa karoora yeroo dheeraa']] },
{ id: 'ultrasound', icon: 'M24 7L42 37A30 30 0 0 1 6 37ZM15 34A18 18 0 0 0 33 34M19 25A9 9 0 0 0 29 25',
name: ['Ultrasound and laboratory','አልትራሳውንድ እና ላቦራቶሪ','Altiraasaawundii fi laaboraatorii'], desc: ['Modern diagnostic services for accurate assessments.','ትክክለኛ ውጤት ለማግኘት ዘመናዊ የምርመራ አገልግሎት።','Bu’aa sirrii argachuuf tajaajila qorannoo ammayyaa.'],
items: [['Pregnancy ultrasound (2D/3D)','የእርግዝና አልትራሳውንድ (2D/3D)','Altiraasaawundii ulfaa (2D/3D)'],['Gynecological ultrasound','የማህፀን አልትራሳውንድ','Altiraasaawundii gadameessaa'],['Diagnostic laboratory tests','የላቦራቶሪ ምርመራ','Qorannoo laaboraatorii'],['Blood work and screenings','የደም ምርመራ','Qorannoo dhiigaa'],['Quick and accurate results','ፈጣን እና ትክክለኛ ውጤት','Bu’aa saffisaa fi sirrii']] },
{ id: 'postnatal', icon: 'M24 41C10 32 6 24 9 16C12 9 21 10 24 17C27 10 36 9 39 16C42 24 38 32 24 41M24 33C18 29 17 25 20 23C22 22 24 24 24 26C24 24 26 22 28 23C31 25 30 29 24 33',
name: ['Postnatal care','የድኅረ ወሊድ እንክብካቤ','Kunuunsa da’umsa boodaa'], desc: ['Comprehensive care for mothers after delivery.','ከወሊድ በኋላ ለእናቶች የሚሰጥ የተሟላ እንክብካቤ።','Da’umsa booda haadholiif kunuunsa guutuu.'],
items: [['Postpartum health checkups','ከወሊድ በኋላ የጤና ምርመራ','Qorannoo fayyaa da’umsa boodaa'],['Recovery monitoring','የማገገም ክትትል','Hordoffii dandamachuu'],['Breastfeeding support','የጡት ማጥባት ድጋፍ','Deeggarsa harma hoosisuu'],['Newborn care guidance','ስለ ጨቅላ ሕፃን እንክብካቤ ምክር','Gorsa kunuunsa daa’ima haaraa dhalatee'],['Mental health support','የአእምሮ ጤና ድጋፍ','Deeggarsa fayyaa sammuu']] },
{ id: 'fertility', icon: 'M24 18a6 6 0 1 0 .1 0M24 18C15 4 33 4 24 18M30 24C44 15 44 33 30 24M24 30C33 44 15 44 24 30M18 24C4 33 4 15 18 24',
name: ['Fertility consultation','የመውለድ ችሎታ ምክክር','Gorsa dandeettii da’uu'], desc: ['Expert assessment and support for fertility concerns.','ልጅ ለመውለድ ለተቸገሩ የባለሙያ ምርመራ እና ድጋፍ።','Rakkoo dandeettii da’uutiif qorannoo fi deeggarsa ogeessaa.'],
items: [['Fertility assessments','የመውለድ ችሎታ ምርመራ','Qorannoo dandeettii da’uu'],['Hormone level testing','የሆርሞን መጠን ምርመራ','Qorannoo hanga hormoonii'],['Ovulation monitoring','የእንቁላል መውጣት (ኦቩሌሽን) ክትትል','Hordoffii yeroo hanqaaquun itti ba’u (oovuleeshinii)'],['Counseling and guidance','ምክር እና መመሪያ','Gorsaa fi qajeelfama'],['Treatment recommendations','የሕክምና ምክረ ሐሳብ','Yaada furmaata yaalaa']] }];

export type Text = Record<keyof typeof T, string>

export const href = (lang: Lang, page: PageId) =>
  '/' + [lang === 'en' ? '' : lang, page === 'home' ? '' : page].filter(Boolean).join('/')

export function getContent(lang: Lang) {
  const i = LANGS.findIndex((l) => l.id === lang)
  const t = Object.fromEntries(Object.entries(T).map(([k, v]) => [k, v[i]])) as Text
  const pair = (r: string[][]) => ({ title: r[0][i], text: r[1][i] })
  return {
    t,
    why: WHY.map(pair),
    values: VALUES.map(pair),
    expertise: EXPERT.map((x) => x[i]),
    steps: STEPS.map((x) => x[i]),
    services: S.map((s) => ({
      id: s.id,
      icon: s.icon,
      name: s.name[i],
      short: s.short?.[i] ?? '',
      full: (s.full ?? s.name)[i],
      // For the booking list: this language, then the other two in brackets
      option: `${s.name[i]} (${s.name.filter((_, n) => n !== i).join(' / ')})`,
      desc: s.desc[i],
      items: s.items.map((x) => x[i]),
    })),
  }
}
export type Content = ReturnType<typeof getContent>
