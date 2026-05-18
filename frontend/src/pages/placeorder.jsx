import { useContext, useEffect, useMemo, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import Title from '../components/Title'
import { ShopContext } from '../context/ShopContext'
import { useAuth } from '../context/AuthContext'
import { assets } from '../assets/assets'

const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:4000'

const PlaceOrder = () => {
  const { cartItems, products, currency, delivery_charge, clearCart } = useContext(ShopContext)
  const { user, token, isAuthenticated, authLoaded } = useAuth()
  const navigate = useNavigate()
  const [shipping, setShipping] = useState({ name: '', address: '', city: '', state: '', postalCode: '', phone: '', countryCode: '+91', country: 'IN' })
  const [paymentMethod, setPaymentMethod] = useState('razorpay')
  const [notes, setNotes] = useState('')
  const [selectedCountry, setSelectedCountry] = useState('IN')

  useEffect(() => {
    if (authLoaded && !isAuthenticated) {
      toast.info('Please log in before placing an order.')
      navigate('/login')
    }
  }, [authLoaded, isAuthenticated, navigate])

  useEffect(() => {
    if (user?.name && !shipping.name) {
      setShipping((prev) => ({ ...prev, name: user.name }))
    }
  }, [user, shipping.name])

  const cartList = useMemo(() => {
    return Object.entries(cartItems).flatMap(([productId, sizes]) => {
      const product = products.find((item) => item._id === productId)
      if (!product) return []
      return Object.entries(sizes).map(([size, quantity]) => ({
        ...product,
        selectedSize: size,
        quantity,
        itemTotal: product.price * quantity
      }))
    })
  }, [cartItems, products])

  const subtotal = cartList.reduce((sum, item) => sum + item.itemTotal, 0)
  const delivery = cartList.length ? delivery_charge : 0
  const total = subtotal + delivery

  const handleChange = (event) => {
    const { name, value } = event.target
    setShipping((prev) => ({ ...prev, [name]: value }))
  }

  const handleCountryChange = (event) => {
    const countryCode = event.target.value
    setSelectedCountry(countryCode)
    
    // Update phone country code based on selected country
    const countryPhoneCodes = {
      'US': '+1',
      'GB': '+44',
      'CA': '+1',
      'AU': '+61',
      'DE': '+49',
      'FR': '+33',
      'JP': '+81',
      'CN': '+86',
      'IN': '+91',
      'SG': '+65',
      'AE': '+971',
      'SA': '+966'
    }
    setShipping(prev => ({ 
      ...prev, 
      country: countryCode,
      countryCode: countryPhoneCodes[countryCode] || '+91' 
    }))
  }

  const validatePostalCode = (postalCode, country) => {
    const patterns = {
      'US': /^\d{5}(-\d{4})?$/,
      'GB': /^[A-Z]{1,2}[0-9][A-Z0-9]? ?[0-9][A-Z]{2}$/i,
      'CA': /^[A-Z]\d[A-Z] ?\d[A-Z]\d$/i,
      'AU': /^\d{4}$/,
      'DE': /^\d{5}$/,
      'FR': /^\d{5}$/,
      'JP': /^\d{3}-\d{4}$/,
      'CN': /^\d{6}$/,
      'IN': /^\d{6}$/,
      'SG': /^\d{6}$/,
      'AE': /^\d{5,6}$/,
      'SA': /^\d{5}$/
    }
    return patterns[country]?.test(postalCode) || false
  }

  const validateCity = (city, country) => {
    // Basic validation - check if city is not empty and contains only letters, spaces, and hyphens
    if (!city || city.trim().length < 2) return false
    return /^[a-zA-Z\s\-']+$/.test(city.trim())
  }

  const validateCityPinCode = (city, pinCode, country) => {
    if (country !== 'IN') return true // Skip validation for non-Indian cities for now
    
    const cityPinMapping = {
      'mumbai': ['400001', '400002', '400003', '400004', '400005', '400006', '400007', '400008', '400009', '400010', '400011', '400012', '400013', '400014', '400015', '400016', '400017', '400018', '400019', '400020', '400021', '400022', '400023', '400024', '400025', '400026', '400027', '400028', '400029', '400030', '400031', '400032', '400033', '400034', '400035', '400036', '400037', '400038', '400039', '400040', '400041', '400042', '400043', '400044', '400045', '400046', '400047', '400048', '400049', '400050', '400051', '400052', '400053', '400054', '400055', '400056', '400057', '400058', '400059', '400060', '400061', '400062', '400063', '400064', '400065', '400066', '400067', '400068', '400069', '400070', '400071', '400072', '400073', '400074', '400075', '400076', '400077', '400078', '400079', '400080', '400081', '400082', '400083', '400084', '400085', '400086', '400087', '400088', '400089', '400090', '400091', '400092', '400093', '400094', '400095', '400096', '400097', '400098', '400099', '400100'],
      'delhi': ['110001', '110002', '110003', '110004', '110005', '110006', '110007', '110008', '110009', '110010', '110011', '110012', '110013', '110014', '110015', '110016', '110017', '110018', '110019', '110020', '110021', '110022', '110023', '110024', '110025', '110026', '110027', '110028', '110029', '110030', '110031', '110032', '110033', '110034', '110035', '110036', '110037', '110038', '110039', '110040', '110041', '110042', '110043', '110044', '110045', '110046', '110047', '110048', '110049', '110050', '110051', '110052', '110053', '110054', '110055', '110056', '110057', '110058', '110059', '110060', '110061', '110062', '110063', '110064', '110065', '110066', '110067', '110068', '110069', '110070', '110071', '110072', '110073', '110074', '110075', '110076', '110077', '110078', '110079', '110080', '110081', '110082', '110083', '110084', '110085', '110086', '110087', '110088', '110089', '110090', '110091', '110092', '110093', '110094', '110095', '110096', '110097', '110098', '110099', '110100'],
      'bangalore': ['560001', '560002', '560003', '560004', '560005', '560006', '560007', '560008', '560009', '560010', '560011', '560012', '560013', '560014', '560015', '560016', '560017', '560018', '560019', '560020', '560021', '560022', '560023', '560024', '560025', '560026', '560027', '560028', '560029', '560030', '560031', '560032', '560033', '560034', '560035', '560036', '560037', '560038', '560039', '560040', '560041', '560042', '560043', '560044', '560045', '560046', '560047', '560048', '560049', '560050', '560051', '560052', '560053', '560054', '560055', '560056', '560057', '560058', '560059', '560060', '560061', '560062', '560063', '560064', '560065', '560066', '560067', '560068', '560069', '560070', '560071', '560072', '560073', '560074', '560075', '560076', '560077', '560078', '560079', '560080', '560081', '560082', '560083', '560084', '560085', '560086', '560087', '560088', '560089', '560090', '560091', '560092', '560093', '560094', '560095', '560096', '560097', '560098', '560099', '560100'],
      'hyderabad': ['500001', '500002', '500003', '500004', '500005', '500006', '500007', '500008', '500009', '500010', '500011', '500012', '500013', '500014', '500015', '500016', '500017', '500018', '500019', '500020', '500021', '500022', '500023', '500024', '500025', '500026', '500027', '500028', '500029', '500030', '500031', '500032', '500033', '500034', '500035', '500036', '500037', '500038', '500039', '500040', '500041', '500042', '500043', '500044', '500045', '500046', '500047', '500048', '500049', '500050', '500051', '500052', '500053', '500054', '500055', '500056', '500057', '500058', '500059', '500060', '500061', '500062', '500063', '500064', '500065', '500066', '500067', '500068', '500069', '500070', '500071', '500072', '500073', '500074', '500075', '500076', '500077', '500078', '500079', '500080', '500081', '500082', '500083', '500084', '500085', '500086', '500087', '500088', '500089', '500090', '500091', '500092', '500093', '500094', '500095', '500096', '500097', '500098', '500099', '500100'],
      'chennai': ['600001', '600002', '600003', '600004', '600005', '600006', '600007', '600008', '600009', '600010', '600011', '600012', '600013', '600014', '600015', '600016', '600017', '600018', '600019', '600020', '600021', '600022', '600023', '600024', '600025', '600026', '600027', '600028', '600029', '600030', '600031', '600032', '600033', '600034', '600035', '600036', '600037', '600038', '600039', '600040', '600041', '600042', '600043', '600044', '600045', '600046', '600047', '600048', '600049', '600050', '600051', '600052', '600053', '600054', '600055', '600056', '600057', '600058', '600059', '600060', '600061', '600062', '600063', '600064', '600065', '600066', '600067', '600068', '600069', '600070', '600071', '600072', '600073', '600074', '600075', '600076', '600077', '600078', '600079', '600080', '600081', '600082', '600083', '600084', '600085', '600086', '600087', '600088', '600089', '600090', '600091', '600092', '600093', '600094', '600095', '600096', '600097', '600098', '600099', '600100'],
      'kolkata': ['700001', '700002', '700003', '700004', '700005', '700006', '700007', '700008', '700009', '700010', '700011', '700012', '700013', '700014', '700015', '700016', '700017', '700018', '700019', '700020', '700021', '700022', '700023', '700024', '700025', '700026', '700027', '700028', '700029', '700030', '700031', '700032', '700033', '700034', '700035', '700036', '700037', '700038', '700039', '700040', '700041', '700042', '700043', '700044', '700045', '700046', '700047', '700048', '700049', '700050', '700051', '700052', '700053', '700054', '700055', '700056', '700057', '700058', '700059', '700060', '700061', '700062', '700063', '700064', '700065', '700066', '700067', '700068', '700069', '700070', '700071', '700072', '700073', '700074', '700075', '700076', '700077', '700078', '700079', '700080', '700081', '700082', '700083', '700084', '700085', '700086', '700087', '700088', '700089', '700090', '700091', '700092', '700093', '700094', '700095', '700096', '700097', '700098', '700099', '700100'],
      'pune': ['411001', '411002', '411003', '411004', '411005', '411006', '411007', '411008', '411009', '411010', '411011', '411012', '411013', '411014', '411015', '411016', '411017', '411018', '411019', '411020', '411021', '411022', '411023', '411024', '411025', '411026', '411027', '411028', '411029', '411030', '411031', '411032', '411033', '411034', '411035', '411036', '411037', '411038', '411039', '411040', '411041', '411042', '411043', '411044', '411045', '411046', '411047', '411048', '411049', '411050', '411051', '411052', '411053', '411054', '411055', '411056', '411057', '411058', '411059', '411060', '411061', '411062', '411063', '411064', '411065', '411066', '411067', '411068', '411069', '411070', '411071', '411072', '411073', '411074', '411075', '411076', '411077', '411078', '411079', '411080', '411081', '411082', '411083', '411084', '411085', '411086', '411087', '411088', '411089', '411090', '411091', '411092', '411093', '411094', '411095', '411096', '411097', '411098', '411099', '411100'],
      'ahmedabad': ['380001', '380002', '380003', '380004', '380005', '380006', '380007', '380008', '380009', '380010', '380011', '380012', '380013', '380014', '380015', '380016', '380017', '380018', '380019', '380020', '380021', '380022', '380023', '380024', '380025', '380026', '380027', '380028', '380029', '380030', '380031', '380032', '380033', '380034', '380035', '380036', '380037', '380038', '380039', '380040', '380041', '380042', '380043', '380044', '380045', '380046', '380047', '380048', '380049', '380050', '380051', '380052', '380053', '380054', '380055', '380056', '380057', '380058', '380059', '380060', '380061', '380062', '380063', '380064', '380065', '380066', '380067', '380068', '380069', '380070', '380071', '380072', '380073', '380074', '380075', '380076', '380077', '380078', '380079', '380080', '380081', '380082', '380083', '380084', '380085', '380086', '380087', '380088', '380089', '380090', '380091', '380092', '380093', '380094', '380095', '380096', '380097', '380098', '380099', '380100'],
      'jaipur': ['302001', '302002', '302003', '302004', '302005', '302006', '302007', '302008', '302009', '302010', '302011', '302012', '302013', '302014', '302015', '302016', '302017', '302018', '302019', '302020', '302021', '302022', '302023', '302024', '302025', '302026', '302027', '302028', '302029', '302030', '302031', '302032', '302033', '302034', '302035', '302036', '302037', '302038', '302039', '302040', '302041', '302042', '302043', '302044', '302045', '302046', '302047', '302048', '302049', '302050', '302051', '302052', '302053', '302054', '302055', '302056', '302057', '302058', '302059', '302060', '302061', '302062', '302063', '302064', '302065', '302066', '302067', '302068', '302069', '302070', '302071', '302072', '302073', '302074', '302075', '302076', '302077', '302078', '302079', '302080', '302081', '302082', '302083', '302084', '302085', '302086', '302087', '302088', '302089', '302090', '302091', '302092', '302093', '302094', '302095', '302096', '302097', '302098', '302099', '302100'],
      'surat': ['395001', '395002', '395003', '395004', '395005', '395006', '395007', '395008', '395009', '395010', '395011', '395012', '395013', '395014', '395015', '395016', '395017', '395018', '395019', '395020', '395021', '395022', '395023', '395024', '395025', '395026', '395027', '395028', '395029', '395030', '395031', '395032', '395033', '395034', '395035', '395036', '395037', '395038', '395039', '395040', '395041', '395042', '395043', '395044', '395045', '395046', '395047', '395048', '395049', '395050', '395051', '395052', '395053', '395054', '395055', '395056', '395057', '395058', '395059', '395060', '395061', '395062', '395063', '395064', '395065', '395066', '395067', '395068', '395069', '395070', '395071', '395072', '395073', '395074', '395075', '395076', '395077', '395078', '395079', '395080', '395081', '395082', '395083', '395084', '395085', '395086', '395087', '395088', '395089', '395090', '395091', '395092', '395093', '395094', '395095', '395096', '395097', '395098', '395099', '395100'],
      'lucknow': ['226001', '226002', '226003', '226004', '226005', '226006', '226007', '226008', '226009', '226010', '226011', '226012', '226013', '226014', '226015', '226016', '226017', '226018', '226019', '226020', '226021', '226022', '226023', '226024', '226025', '226026', '226027', '226028', '226029', '226030', '226031', '226032', '226033', '226034', '226035', '226036', '226037', '226038', '226039', '226040', '226041', '226042', '226043', '226044', '226045', '226046', '226047', '226048', '226049', '226050', '226051', '226052', '226053', '226054', '226055', '226056', '226057', '226058', '226059', '226060', '226061', '226062', '226063', '226064', '226065', '226066', '226067', '226068', '226069', '226070', '226071', '226072', '226073', '226074', '226075', '226076', '226077', '226078', '226079', '226080', '226081', '226082', '226083', '226084', '226085', '226086', '226087', '226088', '226089', '226090', '226091', '226092', '226093', '226094', '226095', '226096', '226097', '226098', '226099', '226100'],
      'nagpur': ['440001', '440002', '440003', '440004', '440005', '440006', '440007', '440008', '440009', '440010', '440011', '440012', '440013', '440014', '440015', '440016', '440017', '440018', '440019', '440020', '440021', '440022', '440023', '440024', '440025', '440026', '440027', '440028', '440029', '440030', '440031', '440032', '440033', '440034', '440035', '440036', '440037', '440038', '440039', '440040', '440041', '440042', '440043', '440044', '440045', '440046', '440047', '440048', '440049', '440050', '440051', '440052', '440053', '440054', '440055', '440056', '440057', '440058', '440059', '440060', '440061', '440062', '440063', '440064', '440065', '440066', '440067', '440068', '440069', '440070', '440071', '440072', '440073', '440074', '440075', '440076', '440077', '440078', '440079', '440080', '440081', '440082', '440083', '440084', '440085', '440086', '440087', '440088', '440089', '440090', '440091', '440092', '440093', '440094', '440095', '440096', '440097', '440098', '440099', '440100'],
      'indore': ['452001', '452002', '452003', '452004', '452005', '452006', '452007', '452008', '452009', '452010', '452011', '452012', '452013', '452014', '452015', '452016', '452017', '452018', '452019', '452020', '452021', '452022', '452023', '452024', '452025', '452026', '452027', '452028', '452029', '452030', '452031', '452032', '452033', '452034', '452035', '452036', '452037', '452038', '452039', '452040', '452041', '452042', '452043', '452044', '452045', '452046', '452047', '452048', '452049', '452050', '452051', '452052', '452053', '452054', '452055', '452056', '452057', '452058', '452059', '452060', '452061', '452062', '452063', '452064', '452065', '452066', '452067', '452068', '452069', '452070', '452071', '452072', '452073', '452074', '452075', '452076', '452077', '452078', '452079', '452080', '452081', '452082', '452083', '452084', '452085', '452086', '452087', '452088', '452089', '452090', '452091', '452092', '452093', '452094', '452095', '452096', '452097', '452098', '452099', '452100'],
      'thane': ['400601', '400602', '400603', '400604', '400605', '400606', '400607', '400608', '400609', '400610', '400611', '400612', '400613', '400614', '400615', '400616', '400617', '400618', '400619', '400620', '400621', '400622', '400623', '400624', '400625', '400626', '400627', '400628', '400629', '400630', '400631', '400632', '400633', '400634', '400635', '400636', '400637', '400638', '400639', '400640', '400641', '400642', '400643', '400644', '400645', '400646', '400647', '400648', '400649', '400650', '400651', '400652', '400653', '400654', '400655', '400656', '400657', '400658', '400659', '400660', '400661', '400662', '400663', '400664', '400665', '400666', '400667', '400668', '400669', '400670', '400671', '400672', '400673', '400674', '400675', '400676', '400677', '400678', '400679', '400680', '400681', '400682', '400683', '400684', '400685', '400686', '400687', '400688', '400689', '400690', '400691', '400692', '400693', '400694', '400695', '400696', '400697', '400698', '400699', '400700'],
      'bhopal': ['462001', '462002', '462003', '462004', '462005', '462006', '462007', '462008', '462009', '462010', '462011', '462012', '462013', '462014', '462015', '462016', '462017', '462018', '462019', '462020', '462021', '462022', '462023', '462024', '462025', '462026', '462027', '462028', '462029', '462030', '462031', '462032', '462033', '462034', '462035', '462036', '462037', '462038', '462039', '462040', '462041', '462042', '462043', '462044', '462045', '462046', '462047', '462048', '462049', '462050', '462051', '462052', '462053', '462054', '462055', '462056', '462057', '462058', '462059', '462060', '462061', '462062', '462063', '462064', '462065', '462066', '462067', '462068', '462069', '462070', '462071', '462072', '462073', '462074', '462075', '462076', '462077', '462078', '462079', '462080', '462081', '462082', '462083', '462084', '462085', '462086', '462087', '462088', '462089', '462090', '462091', '462092', '462093', '462094', '462095', '462096', '462097', '462098', '462099', '462100'],
      'visakhapatnam': ['530001', '530002', '530003', '530004', '530005', '530006', '530007', '530008', '530009', '530010', '530011', '530012', '530013', '530014', '530015', '530016', '530017', '530018', '530019', '530020', '530021', '530022', '530023', '530024', '530025', '530026', '530027', '530028', '530029', '530030', '530031', '530032', '530033', '530034', '530035', '530036', '530037', '530038', '530039', '530040', '530041', '530042', '530043', '530044', '530045', '530046', '530047', '530048', '530049', '530050', '530051', '530052', '530053', '530054', '530055', '530056', '530057', '530058', '530059', '530060', '530061', '530062', '530063', '530064', '530065', '530066', '530067', '530068', '530069', '530070', '530071', '530072', '530073', '530074', '530075', '530076', '530077', '530078', '530079', '530080', '530081', '530082', '530083', '530084', '530085', '530086', '530087', '530088', '530089', '530090', '530091', '530092', '530093', '530094', '530095', '530096', '530097', '530098', '530099', '530100'],
      'coimbatore': ['641001', '641002', '641003', '641004', '641005', '641006', '641007', '641008', '641009', '641010', '641011', '641012', '641013', '641014', '641015', '641016', '641017', '641018', '641019', '641020', '641021', '641022', '641023', '641024', '641025', '641026', '641027', '641028', '641029', '641030', '641031', '641032', '641033', '641034', '641035', '641036', '641037', '641038', '641039', '641040', '641041', '641042', '641043', '641044', '641045', '641046', '641047', '641048', '641049', '641050', '641051', '641052', '641053', '641054', '641055', '641056', '641057', '641058', '641059', '641060', '641061', '641062', '641063', '641064', '641065', '641066', '641067', '641068', '641069', '641070', '641071', '641072', '641073', '641074', '641075', '641076', '641077', '641078', '641079', '641080', '641081', '641082', '641083', '641084', '641085', '641086', '641087', '641088', '641089', '641090', '641091', '641092', '641093', '641094', '641095', '641096', '641097', '641098', '641099', '641100']
    }
    
    const normalizedCity = city.toLowerCase().trim()
    const validPincodes = cityPinMapping[normalizedCity]
    
    if (!validPincodes) {
      // City not in our database, allow any valid format PIN code
      return validatePostalCode(pinCode, country)
    }
    
    return validPincodes.includes(pinCode)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (!isAuthenticated) {
      toast.error('Please log in before placing an order.')
      navigate('/login')
      return
    }

    if (!token) {
      toast.error('Unable to verify your session. Please log in again.')
      navigate('/login')
      return
    }

    if (cartList.length === 0) {
      toast.error('Add items to cart before placing an order.')
      return
    }

    if (!shipping.name || !shipping.address || !shipping.city || !shipping.state || !shipping.postalCode || !shipping.phone) {
      toast.error('Please complete your shipping details before placing the order.')
      return
    }

    if (!validateCity(shipping.city, selectedCountry)) {
      toast.error('Please enter a valid city name.')
      return
    }

    if (!validateCityPinCode(shipping.city, shipping.postalCode, selectedCountry)) {
      toast.error('Please enter a valid postal code for your city.')
      return
    }

    if (!/^\d+$/.test(shipping.phone)) {
      toast.error('Please enter a valid phone number with digits only.')
      return
    }

    const orderPayload = {
      shipping,
      paymentMethod,
      notes,
      items: cartList.map((item) => ({
        productId: item._id,
        name: item.name,
        selectedSize: item.selectedSize,
        quantity: item.quantity,
        itemTotal: item.itemTotal,
        price: item.price,
        image: item.image,
        category: item.category,
        subCategory: item.subCategory
      })),
      subtotal,
      delivery,
      total
    }

    try {
      const response = await axios.post(`${backendUrl}/api/order/add`, orderPayload, {
        headers: { Authorization: `Bearer ${token}` }
      })

      if (!response.data.success) {
        toast.error(response.data.message || 'Unable to record order on the server.')
        return
      }

      toast.success('Order placed successfully and saved on the server.')
      clearCart()
      navigate('/orders')
    } catch (error) {
      console.error('Order submission failed:', error)
      toast.error('Could not save the order on the server. Please try again later.')
    }
  }

  return (
    <div className='border-t pt-10'>
      <div className='mb-8'>
        <Title text1='PLACE' text2='ORDER' />
        <p className='text-gray-500'>Review your shipping details and confirm your purchase.</p>
      </div>

      {cartList.length === 0 ? (
        <div className='rounded-[32px] border border-gray-200 bg-gray-50 p-10 text-center'>
          <p className='text-xl font-semibold text-gray-800'>Your cart is empty</p>
          <p className='mt-3 text-gray-500'>Add items to your cart first to continue to the checkout page.</p>
        </div>
      ) : (
        <div className='grid gap-10 lg:grid-cols-[2fr_1fr]'>
          <div className='rounded-[32px] border border-gray-200 bg-white p-8'>
            <p className='text-lg font-semibold'>Shipping details</p>
            <form className='mt-6 space-y-5' onSubmit={handleSubmit}>
              <div className='grid gap-5 sm:grid-cols-2'>
                <input
                  className='rounded-3xl border border-gray-300 px-4 py-3 outline-none focus:border-[#FF6B6B]'
                  type='text'
                  name='name'
                  value={shipping.name}
                  onChange={handleChange}
                  placeholder='Full name'
                  required
                />
                <div className='flex gap-2'>
                  <select
                    className='rounded-3xl border border-gray-300 px-3 py-3 outline-none focus:border-[#FF6B6B] text-sm'
                    value={selectedCountry}
                    onChange={handleCountryChange}
                    required
                  >
                    <option value='IN'>🇮🇳 +91</option>
                    <option value='US'>🇺🇸 +1</option>
                    <option value='GB'>🇬🇧 +44</option>
                    <option value='CA'>🇨🇦 +1</option>
                    <option value='AU'>🇦🇺 +61</option>
                    <option value='DE'>🇩🇪 +49</option>
                    <option value='FR'>🇫🇷 +33</option>
                    <option value='JP'>🇯🇵 +81</option>
                    <option value='CN'>🇨🇳 +86</option>
                    <option value='SG'>🇸🇬 +65</option>
                    <option value='AE'>🇦🇪 +971</option>
                    <option value='SA'>🇸🇦 +966</option>
                  </select>
                  <input
                    className='flex-1 rounded-3xl border border-gray-300 px-4 py-3 outline-none focus:border-[#FF6B6B]'
                    type='tel'
                    name='phone'
                    value={shipping.phone}
                    onChange={handleChange}
                    placeholder='Phone number'
                    required
                  />
                </div>
              </div>

              <div>
                <input
                  className='w-full rounded-3xl border border-gray-300 px-4 py-3 outline-none focus:border-[#FF6B6B]'
                  type='text'
                  name='address'
                  value={shipping.address}
                  onChange={handleChange}
                  placeholder='Street address'
                  required
                />
              </div>

              <div className='grid gap-5 sm:grid-cols-2'>
                <div>
                  <select
                    className='w-full rounded-3xl border border-gray-300 px-4 py-3 outline-none focus:border-[#FF6B6B] text-gray-700'
                    value={selectedCountry}
                    onChange={handleCountryChange}
                    required
                  >
                    <option value=''>Select Country</option>
                    <option value='IN'>🇮🇳 India</option>
                    <option value='US'>🇺🇸 United States</option>
                    <option value='GB'>🇬🇧 United Kingdom</option>
                    <option value='CA'>🇨🇦 Canada</option>
                    <option value='AU'>🇦🇺 Australia</option>
                    <option value='DE'>🇩🇪 Germany</option>
                    <option value='FR'>🇫🇷 France</option>
                    <option value='JP'>🇯🇵 Japan</option>
                    <option value='CN'>🇨🇳 China</option>
                    <option value='SG'>🇸🇬 Singapore</option>
                    <option value='AE'>🇦🇪 United Arab Emirates</option>
                    <option value='SA'>🇸🇦 Saudi Arabia</option>
                  </select>
                </div>
                <input
                  className='rounded-3xl border border-gray-300 px-4 py-3 outline-none focus:border-[#FF6B6B]'
                  type='text'
                  name='city'
                  value={shipping.city}
                  onChange={handleChange}
                  placeholder='City'
                  required
                />
              </div>
              <div className='grid gap-5 sm:grid-cols-2'>
                <input
                  className='rounded-3xl border border-gray-300 px-4 py-3 outline-none focus:border-[#FF6B6B]'
                  type='text'
                  name='state'
                  value={shipping.state}
                  onChange={handleChange}
                  placeholder='State/Province'
                  required
                />
                <input
                  className='rounded-3xl border border-gray-300 px-4 py-3 outline-none focus:border-[#FF6B6B]'
                  type='text'
                  name='postalCode'
                  value={shipping.postalCode}
                  onChange={handleChange}
                  placeholder={selectedCountry === 'US' ? 'ZIP code' : selectedCountry === 'GB' ? 'Postcode' : 'PIN code'}
                  required
                />
              </div>


              <div>
                <label className='text-sm font-medium text-gray-700'>Order notes (optional)</label>
                <textarea
                  className='mt-2 w-full min-h-[120px] rounded-3xl border border-gray-300 px-4 py-3 outline-none focus:border-[#FF6B6B] resize-none'
                  name='notes'
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  placeholder='Add delivery instructions or notes'
                />
              </div>

              <button type='submit' className='w-full rounded-full bg-[#FF6B6B] px-6 py-3 text-white text-sm'>Confirm order</button>
            </form>
          </div>

          <div className='rounded-[32px] border border-gray-200 bg-gray-50 p-8'>
            <p className='text-lg font-semibold'>Order summary</p>
            <div className='mt-6 space-y-4'>
              {cartList.map((item) => (
                <div key={`${item._id}-${item.selectedSize}`} className='flex items-center gap-4 rounded-3xl border border-gray-200 bg-white p-4'>
                  <img src={item.image[0]} alt={item.name} className='h-20 w-20 rounded-xl object-cover' />
                  <div className='flex-1'>
                    <p className='font-medium'>{item.name}</p>
                    <p className='text-sm text-gray-500'>Size: {item.selectedSize}</p>
                    <p className='text-sm text-gray-500'>Qty: {item.quantity}</p>
                  </div>
                  <p className='font-semibold'>{currency}{item.itemTotal}</p>
                </div>
              ))}
            </div>

            <div className='mt-8 space-y-3 text-sm text-gray-600'>
              <div className='flex justify-between'>
                <span>Subtotal</span>
                <span>{currency}{subtotal}</span>
              </div>
              <div className='flex justify-between'>
                <span>Delivery</span>
                <span>{currency}{delivery}</span>
              </div>
              <div className='flex justify-between border-t border-gray-200 pt-4 text-base font-semibold text-gray-800'>
                <span>Total</span>
                <span>{currency}{total}</span>
              </div>
            </div>

            <div className='mt-8 rounded-[32px] border border-gray-200 bg-white p-6'>
              <p className='text-lg font-semibold mb-4'>Payment method</p>
              <div className='flex flex-col gap-3'>
                <label className={`flex items-center gap-3 rounded-3xl border px-4 py-4 ${paymentMethod === 'razorpay' ? 'border-[#FF6B6B] bg-[#FFF0F0]' : 'border-gray-300 bg-white'}`}>
                  <input type='radio' name='payment' value='razorpay' checked={paymentMethod === 'razorpay'} onChange={() => setPaymentMethod('razorpay')} />
                  <img src={assets.razorpay_logo} alt='Razorpay' className='h-6 w-auto' />
                  
                </label>
                <label className={`flex items-center gap-3 rounded-3xl border px-4 py-4 ${paymentMethod === 'stripe' ? 'border-[#FF6B6B] bg-[#FFF0F0]' : 'border-gray-300 bg-white'}`}>
                  <input type='radio' name='payment' value='stripe' checked={paymentMethod === 'stripe'} onChange={() => setPaymentMethod('stripe')} />
                  <img src={assets.stripe_logo} alt='Stripe' className='h-6 w-auto' />
                 
                </label>
                <label className={`flex items-center gap-3 rounded-3xl border px-4 py-4 ${paymentMethod === 'cod' ? 'border-[#FF6B6B] bg-[#FFF0F0]' : 'border-gray-300 bg-white'}`}>
                  <input type='radio' name='payment' value='cod' checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} />
                  <span className='text-sm'>Pay On Delivery</span>
                </label>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default PlaceOrder
