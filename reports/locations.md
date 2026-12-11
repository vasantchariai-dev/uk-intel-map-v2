# Location check

Checked 291 mapped schemes (site and area precision). Region-wide schemes are not on the map and are not checked.

Rules: flag a site more than 2km from the Nominatim geocode of its `place`; flag any scheme more than 10km outside its region polygon.
Coordinates in `data/schemes.json` have **not** been changed. A geocode of a town name gives the town centre, so a flag is a prompt to check, not proof of an error.

## Flagged for review (4)

| Scheme | Precision | Place | Entered (lat, lng) | Geocode (lat, lng) | Offset (km) | Outside region (km) | Flag |
|---|---|---|---|---|---|---|---|
| tv-teesworks | site | Redcar | 54.605, -1.12 | 54.6179, -1.0688 | 3.6 | inside | 3.6km from geocode |
| gcr-amids | site | Inchinnan / Glasgow Airport, Renfrewshire | 55.878, -4.428 | 55.8594, -4.4248 | 2.1 | inside | 2.1km from geocode |
| bel-gobbins | site | The Gobbins, Islandmagee | 54.81, -5.7 | 54.7810, -5.7079 | 3.3 | inside | 3.3km from geocode |
| gcr-clyde-waterfront-renfrew | site | Renfrew Bridge | 55.88, -4.388 | 56.1356, -3.9329 | 40.1 | inside | 40.1km from geocode |

## Place could not be geocoded (38)

- tv-nzt-power: "Teesworks, Redcar"
- gm-stockport-8: "Stockport town centre (Stockport MDC area)"
- gm-kendals: "Kendal Milne building, Deansgate, Manchester"
- wm-coventry-cultural-gateway: "Former IKEA, Croft Road, Coventry"
- wm-coventry-city-centre-north: "Coventry city centre north"
- wy-lindley-moor-east: "M62 Junction 24, Huddersfield"
- wy-switch-490: "Wakefield Europort, Normanton"
- mk-east: "East of the M1, Milton Keynes"
- mk-lower-westside: "Lower Westside, Central Milton Keynes"
- mk-events-venue: "Lower Westside, Central Milton Keynes"
- ne-health-innovation-neighbourhood: "Former Newcastle General Hospital site"
- ne-northumberland-strategic-site: "Cambois, near Blyth"
- ne-forrest-park: "Forrest Park, Newton Aycliffe"
- em-explore-park: "Explore Park, Worksop"
- lcr-earlsfield-park: "Near M57 Junction 2, Knowsley"
- lcr-dock-branch: "Dock Branch, Birkenhead"
- lcr-mallory-irvine: "Birkenhead town centre"
- lcr-kings-dock: "King's Dock, Liverpool"
- bel-i4c: "St Patrick's Barracks, Ballymena"
- bel-bangor-waterfront: "Bangor seafront"
- bel-lagan-bridge: "River Lagan near Ormeau Park, Belfast"
- sy-unity: "Unity, near Stainforth"
- sy-carcroft-hav: "Carcroft Common, Doncaster"
- tv-boho-zone: "Boho Zone, Middlesbrough"
- tv-tees-central: "Tees Marshalling Yards, Thornaby"
- tv-seah-wind: "Teesworks, Redcar"
- ccr-aberthaw-tidal-lagoon: "Aberthaw coast"
- gcr-canal-north-gateway: "Sighthill and Port Dundas, Glasgow"
- gcr-collegelands-calton-barras: "Calton and the Barras, Glasgow"
- gcr-govan-partick-bridge: "River Clyde, Govan"
- gcr-gartcosh-glenboig: "Gartcosh and Glenboig"
- yny-olympia-park: "Olympia Park, Barlby Road, Selby"
- yny-gascoigne-wood: "Gascoigne Wood, Sherburn in Elmet"
- yny-maltkiln: "Near Cattal, between Harrogate and York"
- yny-scarborough-business-park: "Scarborough Business Park, Eastfield"
- yny-woodsmith: "Woodsmith mine, near Whitby"
- gm-stretford: "Stretford town centre"
- gm-wigan-hindley-link: "Between Wigan and Hindley"

## Outside the region boundary by 10km or less (9)

Expected for some schemes, such as the Gigapark and the East Midlands Freeport airport site. Not corrected.

- wm-gigapark: 0.5km outside West Midlands
- em-freeport: 3.3km outside East Midlands
- em-emagic: 1.8km outside East Midlands
- lcr-woodside: 0.0km outside Liverpool City Region
- lcr-north-perimeter-road: 0.2km outside Liverpool City Region
- bel-bangor-waterfront: 0.0km outside Belfast Region City Deal
- ccr-aberthaw-tidal-lagoon: 0.4km outside Cardiff Capital Region
- gcr-govan-partick-bridge: 0.0km outside Glasgow City Region
- gcr-inchgreen: 0.0km outside Glasgow City Region

## Identical coordinates (1 group)

These markers sit exactly on top of each other on the map. All remain reachable from the list.

- wy-national-poetry-centre, wy-campus-reimagined

## All mapped schemes

| Scheme | Precision | Place | Entered (lat, lng) | Geocode (lat, lng) | Offset (km) | Outside region (km) | Flag |
|---|---|---|---|---|---|---|---|
| sy-airport-city | site | Finningley, Doncaster | 53.4805, -1.0106 | 53.4858, -0.9890 | 1.5 | inside |  |
| sy-investment-zone | area | Sheffield Business Park, Sheffield | 53.39, -1.39 | 53.3957, -1.3826 | 0.8 | inside |  |
| sy-compass | area | Sheffield Business Park | 53.396, -1.392 | 53.3957, -1.3826 | 0.6 | inside |  |
| sy-amp | site | Catcliffe, Rotherham | 53.3925, -1.382 | 53.3923, -1.3627 | 1.3 | inside |  |
| wm-bemdc | area | East Birmingham | 52.478, -1.865 | 52.4781, -1.8288 | 2.5 | inside |  |
| wm-sports-quarter | site | Bordesley Green, Birmingham | 52.475, -1.864 | 52.4759, -1.8512 | 0.9 | inside |  |
| wm-bkq | area | Aston University, Birmingham | 52.487, -1.886 | 52.4862, -1.8885 | 0.2 | inside |  |
| wm-gigapark | site | Coventry Airport, Baginton | 52.3697, -1.4797 | 52.3701, -1.4812 | 0.1 | 0.5 |  |
| wm-gic | area | Wolverhampton | 52.592, -2.118 | 52.5848, -2.1276 | 1.0 | inside |  |
| wm-coventry-station | site | Coventry station | 52.4007, -1.5135 | 52.4009, -1.5135 | 0.0 | inside |  |
| wm-mell-square | site | Mell Square, Solihull | 52.413, -1.779 | 52.4136, -1.7766 | 0.2 | inside |  |
| em-investment-zone | area | Infinity Park, Derby (lead site) | 52.882, -1.456 | 52.8760, -1.4664 | 1.0 | inside |  |
| em-freeport | area | East Midlands Airport | 52.8311, -1.3281 | 52.8281, -1.3327 | 0.5 | 3.3 |  |
| em-ratcliffe | site | Ratcliffe-on-Soar Power Station, Nottinghamshire | 52.864, -1.255 | 52.8614, -1.2555 | 0.3 | inside |  |
| em-step-fusion | site | West Burton, Bassetlaw | 53.36, -0.81 | 53.3590, -0.8008 | 0.6 | inside |  |
| em-trent-supercluster | area | Trent valley, Bassetlaw | 53.3, -0.78 | 53.3891, -0.8796 | 11.9 | inside |  |
| em-becketwell | site | Derby city centre | 52.9205, -1.48 | 52.9243, -1.4755 | 0.5 | inside |  |
| em-peak-resort | area | Unstone, Chesterfield (verify) | 53.29, -1.45 | 53.2837, -1.4274 | 1.7 | inside |  |
| em-team-derby | area | Derby | 52.9225, -1.4746 | 52.9142, -1.4720 | 0.9 | inside |  |
| em-alstom | site | Litchurch Lane, Derby | 52.907, -1.463 | 52.9079, -1.4613 | 0.2 | inside |  |
| wy-mass-transit | area | Leeds–Bradford | 53.8, -1.65 | 53.8667, -1.6568 | 7.4 | inside |  |
| wy-leeds-innovation-village | site | Leeds General Infirmary | 53.803, -1.556 | 53.8024, -1.5548 | 0.1 | inside |  |
| wy-nhic-huddersfield | area | Huddersfield | 53.651, -1.777 | 53.6467, -1.7822 | 0.6 | inside |  |
| wy-bradford-dhez | site | University of Bradford | 53.792, -1.764 | 53.7917, -1.7661 | 0.1 | inside |  |
| wy-ferrybridge | area | Ferrybridge, Wakefield | 53.71, -1.26 | 53.7107, -1.2752 | 1.0 | inside |  |
| wy-lba-parkway | area | Leeds Bradford Airport | 53.866, -1.66 | 53.8667, -1.6568 | 0.2 | inside |  |
| yny-york-central | site | York station | 53.96, -1.096 | 53.9590, -1.0941 | 0.2 | inside |  |
| yny-scarborough-mdz | area | Scarborough | 54.283, -0.4 | 54.2820, -0.4012 | 0.1 | inside |  |
| yny-selby-growth-zone | area | Selby | 53.784, -1.067 | 53.7840, -1.0688 | 0.1 | inside |  |
| yny-drax-ai | site | Drax Power Station | 53.736, -0.997 | 53.7381, -1.0001 | 0.3 | inside |  |
| yny-bioyorkshire | area | University of York | 53.948, -1.053 | 53.9454, -1.0315 | 1.4 | inside |  |
| tv-teesworks | site | Redcar | 54.605, -1.12 | 54.6179, -1.0688 | 3.6 | inside | 3.6km from geocode |
| tv-nzt-power | site | Teesworks, Redcar | 54.606, -1.155 | not found | n/a | inside |  |
| tv-freeport | area | South Bank, Middlesbrough | 54.585, -1.17 | 54.5759, -1.1867 | 1.5 | inside |  |
| tv-investment-zone | area | Middlesbrough | 54.574, -1.234 | 54.5760, -1.2344 | 0.2 | inside |  |
| tv-darlington-station | site | Darlington station | 54.52, -1.547 | 54.5216, -1.5466 | 0.2 | inside |  |
| ne-mdz-newcastle-gateshead | area | Quayside, Newcastle upon Tyne | 54.966, -1.608 | 54.9689, -1.6050 | 0.4 | inside |  |
| ne-forth-yards | site | Forth Banks, Newcastle upon Tyne | 54.966, -1.62 | 54.9657, -1.6165 | 0.2 | inside |  |
| ne-gateshead-quays | site | Gateshead Quayside | 54.968, -1.6 | 54.9686, -1.6065 | 0.4 | inside |  |
| ne-crown-works | site | Pallion, Sunderland | 54.91, -1.418 | 54.9127, -1.4179 | 0.3 | inside |  |
| ne-netpark | site | Sedgefield, County Durham | 54.653, -1.451 | 54.6532, -1.4497 | 0.1 | inside |  |
| ne-leamside | area | Leamside, County Durham | 54.85, -1.5 | 54.8142, -1.5169 | 4.1 | inside |  |
| gcr-amids | site | Inchinnan / Glasgow Airport, Renfrewshire | 55.878, -4.428 | 55.8594, -4.4248 | 2.1 | inside | 2.1km from geocode |
| gcr-clyde-mission | area | Broomielaw, Glasgow | 55.857, -4.28 | 55.8564, -4.2579 | 1.4 | inside |  |
| bel-gii | site | Titanic Quarter, Belfast | 54.608, -5.914 | 54.6050, -5.9109 | 0.4 | inside |  |
| bel-amic | area | Newtownabbey (verify) | 54.687, -5.96 | 54.6779, -5.9249 | 2.5 | inside |  |
| bel-ireach | area | Belfast (verify site) | 54.588, -5.94 | 54.5964, -5.9302 | 1.1 | inside |  |
| bel-belfast-stories | site | Royal Avenue, Belfast | 54.601, -5.93 | 54.6028, -5.9309 | 0.2 | inside |  |
| bel-city-centre | area | Belfast city centre | 54.597, -5.93 | 54.5931, -5.9313 | 0.4 | inside |  |
| ccr-investment-zone | area | Cardiff and Newport | 51.53, -3.08 | 51.4859, -3.1617 | 7.5 | inside |  |
| ccr-kla | site | Imperial Park, Newport | 51.553, -3.043 | 51.5517, -3.0371 | 0.4 | inside |  |
| ccr-csconnected | area | Newport | 51.549, -3.037 | 51.5719, -2.9752 | 5.0 | inside |  |
| ccr-metro-central | site | Cardiff Central | 51.476, -3.179 | 51.4755, -3.1797 | 0.1 | inside |  |
| ccr-northern-valleys | area | Heads of the Valleys | 51.72, -3.3 | 51.7543, -3.4456 | 10.7 | inside |  |
| ccr-aberthaw | site | Aberthaw, Vale of Glamorgan | 51.388, -3.405 | 51.3872, -3.4034 | 0.1 | inside |  |
| wm-smithfield | area | Smithfield, Birmingham | 52.4744, -1.8922 | 52.4744, -1.8922 | 0.0 | inside |  |
| wm-curzon-street | area | Curzon Street, Birmingham | 52.4827, -1.8825 | 52.4832, -1.8806 | 0.1 | inside |  |
| wm-central-heart | area | Martineau Place, Birmingham | 52.4803, -1.8952 | 52.4803, -1.8952 | 0.0 | inside |  |
| wm-digbeth | area | Custard Factory, Digbeth, Birmingham | 52.4754, -1.8846 | 52.4752, -1.8846 | 0.0 | inside |  |
| wm-arden-cross | area | Middle Bickenhill, Solihull | 52.4471, -1.7035 | 52.4471, -1.7035 | 0.0 | inside |  |
| wm-metro-sports-quarter | area | Adderley Park railway station | 52.4831, -1.8554 | 52.4831, -1.8554 | 0.0 | inside |  |
| wm-paradise | site | Paradise, Birmingham | 52.4792, -1.9052 | 52.4792, -1.9052 | 0.0 | inside |  |
| wm-ladywood | area | Ladywood, Birmingham | 52.477, -1.9278 | 52.4770, -1.9278 | 0.0 | inside |  |
| wm-tyseley | area | Tyseley railway station | 52.4539, -1.8386 | 52.4539, -1.8386 | 0.0 | inside |  |
| wm-city-centre-south | area | Bull Yard, Coventry | 52.4059, -1.5122 | 52.4059, -1.5122 | 0.0 | inside |  |
| wm-portersfield | site | Portersfield, Dudley | 52.5109, -2.0788 | 52.5109, -2.0788 | 0.0 | inside |  |
| wm-west-bromwich | area | West Bromwich Central tram stop | 52.5165, -1.9947 | 52.5165, -1.9947 | 0.0 | inside |  |
| wm-wolverhampton-city-centre | area | Wolverhampton railway station | 52.5875, -2.1203 | 52.5875, -2.1203 | 0.0 | inside |  |
| wm-m6-junction-10 | area | Bentley, Walsall | 52.5875, -2.0251 | 52.5875, -2.0251 | 0.0 | inside |  |
| wy-leeds-south-bank | area | Leeds Dock, Leeds | 53.7912, -1.5332 | 53.7912, -1.5332 | 0.0 | inside |  |
| wy-bradford-city-village | area | Oastler Shopping Centre, Bradford | 53.7964, -1.7577 | 53.7964, -1.7577 | 0.0 | inside |  |
| wy-wakefield-city-centre | area | Wakefield Cathedral | 53.683, -1.4968 | 53.6830, -1.4968 | 0.0 | inside |  |
| wy-calderdale-garden-communities | area | Clifton, Brighouse | 53.7122, -1.7777 | 53.7122, -1.7777 | 0.0 | inside |  |
| gm-victoria-north | area | Victoria North, Manchester | 53.4889, -2.2319 | 53.4889, -2.2319 | 0.0 | inside |  |
| gm-whitworth-street-west | site | Whitworth Street West, Manchester | 53.4743, -2.2428 | 53.4743, -2.2428 | 0.0 | inside |  |
| gm-postal-street | site | Postal Street, Manchester | 53.4827, -2.2314 | 53.4827, -2.2314 | 0.0 | inside |  |
| gm-princes-gate | area | Oldham town centre | 53.5426, -2.1114 | 53.5420, -2.1137 | 0.2 | inside |  |
| gm-adelphi-village | site | Adelphi Street, Salford | 53.484, -2.2648 | 53.4840, -2.2648 | 0.0 | inside |  |
| gm-fletcher-street | site | Fletcher Street, Stockport | 53.4094, -2.1583 | 53.4094, -2.1583 | 0.0 | inside |  |
| gm-stockport-8 | area | Stockport town centre (Stockport MDC area) | 53.4057, -2.1624 | not found | n/a | inside |  |
| gm-trafford-wharf | site | Trafford Wharf Road, Trafford | 53.4711, -2.3071 | 53.4711, -2.3071 | 0.0 | inside |  |
| gm-cottonworks-wigan | area | Wigan town centre | 53.5434, -2.633 | 53.5479, -2.7888 | 10.3 | inside |  |
| gm-wingates | site | Wingates Industrial Estate, Westhoughton | 53.558, -2.5323 | 53.5580, -2.5323 | 0.0 | inside |  |
| gm-prestwich | area | Prestwich, Bury | 53.5304, -2.296 | 53.5304, -2.2960 | 0.0 | inside |  |
| gm-upper-brook-street | site | Upper Brook Street, Manchester | 53.4699, -2.2327 | 53.4699, -2.2327 | 0.0 | inside |  |
| gm-kendals | site | Kendal Milne building, Deansgate, Manchester | 53.4817, -2.2471 | not found | n/a | inside |  |
| gm-mayfield | area | Mayfield Park, Manchester | 53.4748, -2.2255 | 53.4748, -2.2255 | 0.0 | inside |  |
| gm-sister | area | Sackville Street, Manchester | 53.4776, -2.2381 | 53.4764, -2.2362 | 0.2 | inside |  |
| gm-mix-manchester | area | Manchester Airport | 53.359, -2.2934 | 53.3503, -2.2804 | 1.3 | inside |  |
| gm-ashton | area | Ashton-under-Lyne | 53.4865, -2.0987 | 53.4865, -2.0987 | 0.0 | inside |  |
| gm-atom-valley | area | Kingsway Business Park, Rochdale | 53.6012, -2.1256 | 53.6012, -2.1256 | 0.0 | inside |  |
| sy-don-valley-corridor | area | Attercliffe, Sheffield | 53.3945, -1.4315 | 53.3945, -1.4315 | 0.0 | inside |  |
| lcr-liverpool-central-kq | area | Liverpool Central station | 53.4042, -2.9795 | 53.4042, -2.9795 | 0.0 | inside |  |
| lcr-health-innovation-liverpool | area | Knowledge Quarter, Liverpool | 53.4056, -2.9692 | 53.4056, -2.9692 | 0.0 | inside |  |
| ne-green-energy-corridor | area | River Tyne | 54.977, -1.5369 | 54.9817, -1.7759 | 15.3 | inside |  |
| wm-uk-central-gateway | area | East Birmingham | 52.48, -1.83 | 52.4781, -1.8288 | 0.2 | inside |  |
| wm-friargate | site | Friargate, Coventry | 52.4018, -1.5137 | 52.4024, -1.5132 | 0.1 | inside |  |
| wm-coventry-cultural-gateway | site | Former IKEA, Croft Road, Coventry | 52.411, -1.509 | not found | n/a | inside |  |
| wm-coventry-city-centre-north | area | Coventry city centre north | 52.4135, -1.508 | not found | n/a | inside |  |
| wm-coventry-vlr | area | Coventry | 52.408, -1.51 | 52.4082, -1.5105 | 0.0 | inside |  |
| wm-metro-brierley-hill | area | Dudley town centre | 52.512, -2.081 | 52.4482, -2.0479 | 7.4 | inside |  |
| wm-port-loop | site | Port Loop, Ladywood, Birmingham | 52.479, -1.925 | 52.4819, -1.9308 | 0.5 | inside |  |
| wm-walsall-gateway | area | Walsall town centre | 52.586, -1.982 | 52.6303, -1.9689 | 5.0 | inside |  |
| wy-one-city-park | site | One City Park, Bradford | 53.7955, -1.752 | 53.7917, -1.7553 | 0.5 | inside |  |
| wy-esholt | area | Esholt, Bradford | 53.853, -1.724 | 53.8586, -1.7244 | 0.6 | inside |  |
| wy-dean-clough | site | Dean Clough, Halifax | 53.7284, -1.8643 | 53.7284, -1.8643 | 0.0 | inside |  |
| wy-copley-data-centre | area | Copley, Halifax | 53.7, -1.8711 | 53.7128, -1.8875 | 1.8 | inside |  |
| wy-minster-view | area | Halifax Minster | 53.7232, -1.8538 | 53.7232, -1.8538 | 0.0 | inside |  |
| wy-toothill-lane | area | Toothill, Rastrick | 53.6868, -1.7827 | 53.6868, -1.7827 | 0.0 | inside |  |
| wy-kershaw-drive | area | Luddendenfoot | 53.7232, -1.9447 | 53.7232, -1.9447 | 0.0 | inside |  |
| wy-new-waterfront | area | Huddersfield Narrow Canal, Huddersfield | 53.641, -1.786 | 53.6410, -1.7860 | 0.0 | inside |  |
| wy-trinity-west | area | Trinity Street, Huddersfield | 53.6499, -1.793 | 53.6487, -1.7924 | 0.1 | inside |  |
| wy-syngenta | area | Leeds Road, Huddersfield | 53.664, -1.76 | 53.6589, -1.7670 | 0.7 | inside |  |
| wy-chidswell | area | Chidswell, Dewsbury | 53.7039, -1.5976 | 53.7039, -1.5976 | 0.0 | inside |  |
| wy-lindley-moor-east | area | M62 Junction 24, Huddersfield | 53.663, -1.837 | not found | n/a | inside |  |
| wy-whitehall-road | area | Whitehall Road, Cleckheaton | 53.7366, -1.7236 | 53.7366, -1.7236 | 0.0 | inside |  |
| wy-bradley-park | area | Bradley, Huddersfield | 53.6818, -1.7846 | 53.6806, -1.7438 | 2.7 | inside |  |
| wy-leeds-innovation-arc | area | Leeds city centre (north) | 53.804, -1.554 | 53.4110, -2.9951 | 104.6 | inside |  |
| wy-elland-road | area | Elland Road, Leeds | 53.7779, -1.5722 | 53.7788, -1.5678 | 0.3 | inside |  |
| wy-british-library-north | site | Temple Works, Leeds | 53.7897, -1.5534 | 53.7897, -1.5534 | 0.0 | inside |  |
| wy-royal-armouries | site | Royal Armouries, Leeds | 53.7918, -1.5323 | 53.7918, -1.5323 | 0.0 | inside |  |
| wy-national-poetry-centre | area | University of Leeds | 53.8067, -1.555 | 53.8066, -1.5558 | 0.1 | inside |  |
| wy-east-of-otley | area | Otley | 53.9055, -1.68 | 53.9055, -1.6939 | 0.9 | inside |  |
| wy-campus-reimagined | area | University of Leeds | 53.8067, -1.555 | 53.8066, -1.5558 | 0.1 | inside |  |
| wy-capitol-park | area | Capitol Park, Tingley | 53.7375, -1.5763 | 53.7375, -1.5763 | 0.0 | inside |  |
| wy-white-rose | area | White Rose Office Park, Leeds | 53.762, -1.5769 | 53.7620, -1.5769 | 0.0 | inside |  |
| wy-skelton-grange | area | Skelton Grange, Leeds | 53.7682, -1.456 | 53.7682, -1.4560 | 0.0 | inside |  |
| wy-nw-leeds-employment-hub | area | Leeds Bradford Airport | 53.86, -1.65 | 53.8667, -1.6568 | 0.9 | inside |  |
| wy-east-leeds-extension | area | Whinmoor, Leeds | 53.83, -1.46 | 53.8361, -1.4560 | 0.7 | inside |  |
| wy-thorpe-park | area | Thorpe Park, Leeds | 53.7949, -1.4248 | 53.7967, -1.4287 | 0.3 | inside |  |
| wy-kirkgate-gateway | area | Kirkgate, Wakefield | 53.68, -1.492 | 53.6793, -1.4921 | 0.1 | inside |  |
| wy-old-westgate-station | site | Westgate, Wakefield | 53.6826, -1.5045 | 53.6825, -1.4986 | 0.4 | inside |  |
| wy-city-fields | area | City Fields, Wakefield | 53.6977, -1.4738 | 53.6977, -1.4738 | 0.0 | inside |  |
| wy-havertop-lane | area | Havertop Lane, Featherstone | 53.6991, -1.3895 | 53.6978, -1.3860 | 0.3 | inside |  |
| wy-langthwaite | area | Langthwaite Business Park, South Kirkby | 53.5934, -1.3089 | 53.5934, -1.3089 | 0.0 | inside |  |
| wy-knottingley-park | area | Knottingley | 53.7092, -1.2383 | 53.7092, -1.2383 | 0.0 | inside |  |
| wy-mountpark-ferrybridge | area | Ferrybridge | 53.717, -1.283 | 53.7107, -1.2752 | 0.9 | inside |  |
| wy-axiom | area | M62 Junction 32, Glasshoughton | 53.71, -1.34 | 53.7128, -1.3390 | 0.3 | inside |  |
| wy-switch-490 | area | Wakefield Europort, Normanton | 53.708, -1.4 | not found | n/a | inside |  |
| wy-castlegate | area | M62 Junction 30 | 53.729, -1.472 | 53.7239, -1.4312 | 2.7 | inside |  |
| gcr-skyrora | area | Cumbernauld, North Lanarkshire | 55.94, -3.95 | 55.9478, -3.9883 | 2.5 | inside |  |
| gcr-sensor-semiconductors | area | University of Glasgow | 55.8721, -4.2882 | 55.8727, -4.2920 | 0.2 | inside |  |
| gcr-laser-packaging | area | University of Glasgow | 55.873, -4.287 | 55.8727, -4.2920 | 0.3 | inside |  |
| gcr-smtp | area | Old Kilpatrick, West Dunbartonshire | 55.924, -4.456 | 55.9261, -4.4617 | 0.4 | inside |  |
| ccr-seren-studios | area | Cardiff | 51.5, -3.21 | 51.4817, -3.1792 | 3.0 | inside |  |
| ccr-crown-business-park | area | Tredegar | 51.776, -3.24 | 51.7733, -3.2470 | 0.6 | inside |  |
| ccr-uskmouth-bess | area | Uskmouth, Newport | 51.551, -2.971 | 51.5529, -2.9668 | 0.4 | inside |  |
| mk-east | area | East of the M1, Milton Keynes | 52.07, -0.7 | not found | n/a | inside |  |
| mk-north | area | North of Milton Keynes | 52.095, -0.75 | 52.0590, -0.8496 | 7.9 | inside |  |
| mk-gateway | site | Saxon Court, Avebury Boulevard | 52.0389, -0.7558 | 52.0389, -0.7558 | 0.0 | inside |  |
| mk-lower-westside | area | Lower Westside, Central Milton Keynes | 52.0362, -0.7705 | not found | n/a | inside |  |
| mk-city-centre-university | area | Central Milton Keynes | 52.041, -0.759 | 52.0429, -0.7540 | 0.4 | inside |  |
| mk-innovation-quarter | area | Central Milton Keynes | 52.04, -0.762 | 52.0429, -0.7540 | 0.6 | inside |  |
| mk-campbell-park-northside | area | Campbell Park, Milton Keynes | 52.049, -0.734 | 52.0460, -0.7243 | 0.7 | inside |  |
| mk-womens-childrens-hospital | site | Milton Keynes University Hospital | 52.0263, -0.7359 | 52.0263, -0.7359 | 0.0 | inside |  |
| mk-justice-quarter | area | Central Milton Keynes | 52.042, -0.757 | 52.0429, -0.7540 | 0.2 | inside |  |
| mk-events-venue | area | Lower Westside, Central Milton Keynes | 52.0358, -0.7695 | not found | n/a | inside |  |
| mk-midsummer-greenway | area | Midsummer Boulevard, Milton Keynes | 52.0448, -0.7495 | 52.0426, -0.7547 | 0.4 | inside |  |
| mk-waste-recovery-park | site | Colts Holm Road, Old Wolverton | 52.0675, -0.817 | 52.0685, -0.8147 | 0.2 | inside |  |
| mk-east-west-rail | area | Bletchley station | 51.9955, -0.736 | 51.9966, -0.7374 | 0.2 | inside |  |
| mk-sciot | area | Bletchley | 51.997, -0.735 | 51.9944, -0.7326 | 0.3 | inside |  |
| ne-riverside-sunderland | area | Riverside Sunderland | 54.906, -1.39 | 51.3929, 0.5447 | 411.4 | inside |  |
| ne-city-gateway-east | area | Northumbria University city campus east, Newcastle | 54.977, -1.606 | 54.9779, -1.6071 | 0.1 | inside |  |
| ne-durham-innovation-district | area | Aykley Heads, Durham | 54.784, -1.588 | 54.7894, -1.5877 | 0.6 | inside |  |
| ne-health-innovation-neighbourhood | area | Former Newcastle General Hospital site | 54.974, -1.643 | not found | n/a | inside |  |
| ne-copelaw | area | Copelaw, Newton Aycliffe | 54.6285, -1.5449 | 54.6273, -1.5483 | 0.3 | inside |  |
| ne-metro-riverside | area | Metro Riverside, Gateshead | 54.9619, -1.6687 | 54.9619, -1.6687 | 0.0 | inside |  |
| ne-peterlee-housing | area | North East Industrial Estate, Peterlee | 54.764, -1.32 | 54.7728, -1.3685 | 3.3 | inside |  |
| ne-ashwood | area | Ashwood Business Park, Ashington | 55.1682, -1.5388 | 55.1682, -1.5388 | 0.0 | inside |  |
| ne-northumberland-strategic-site | area | Cambois, near Blyth | 55.155, -1.53 | not found | n/a | inside |  |
| ne-port-of-blyth | area | Port of Blyth | 55.1334, -1.5147 | 55.1330, -1.5139 | 0.1 | inside |  |
| ne-weetslade | area | Weetslade, North Tyneside | 55.0469, -1.6044 | 55.0469, -1.6044 | 0.0 | inside |  |
| ne-west-hartford | area | West Hartford, Cramlington | 55.099, -1.604 | 55.1039, -1.5977 | 0.7 | inside |  |
| ne-fossway-road | area | Fossway, Newcastle | 54.9798, -1.5647 | 54.9798, -1.5647 | 0.0 | inside |  |
| ne-airport-airlink | area | Newcastle International Airport | 55.034, -1.69 | 55.0384, -1.6964 | 0.6 | inside |  |
| ne-airport-airview-park | area | Newcastle International Airport | 55.036, -1.705 | 55.0384, -1.6964 | 0.6 | inside |  |
| ne-river-tyne-corridor | area | River Tyne, Newcastle | 54.97, -1.58 | 54.9603, -1.6330 | 3.6 | inside |  |
| ne-forrest-park | area | Forrest Park, Newton Aycliffe | 54.606, -1.588 | not found | n/a | inside |  |
| ne-iamss | area | International Advanced Manufacturing Park, Sunderland | 54.9256, -1.4778 | 54.9256, -1.4778 | 0.0 | inside |  |
| ne-integra-61 | area | Integra 61, Bowburn | 54.7217, -1.5289 | 54.7217, -1.5289 | 0.0 | inside |  |
| ne-jade | area | Jade Business Park, Murton | 54.8053, -1.3901 | 54.8053, -1.3901 | 0.0 | inside |  |
| lcr-daresbury-cryogenics | site | Sci-Tech Daresbury | 53.3434, -2.6398 | 53.3434, -2.6398 | 0.0 | inside |  |
| lcr-3mg | area | 3MG, Ditton, Widnes | 53.355, -2.765 | 53.3673, -2.7640 | 1.4 | inside |  |
| lcr-parkside | area | Parkside, Newton-le-Willows | 53.448, -2.6041 | 53.4480, -2.6041 | 0.0 | inside |  |
| lcr-wirral-waters | area | Wirral Waters, Birkenhead | 53.4054, -3.0306 | 53.4054, -3.0306 | 0.0 | inside |  |
| lcr-maghull | area | Maghull, Sefton | 53.518, -2.923 | 53.5176, -2.9443 | 1.4 | inside |  |
| lcr-st-helens-campus | area | Glass Futures, St Helens | 53.4365, -2.721 | 53.4458, -2.7266 | 1.1 | inside |  |
| em-emagic | area | East Midlands Gateway, Kegworth | 52.8335, -1.3005 | 52.8335, -1.3005 | 0.0 | 1.8 |  |
| em-emip | area | Etwall, South Derbyshire | 52.879, -1.577 | 52.8819, -1.6018 | 1.7 | inside |  |
| em-infinity-park | area | Infinity Park, Derby | 52.876, -1.4664 | 52.8760, -1.4664 | 0.0 | inside |  |
| em-hartington | area | Hartington, Staveley, Chesterfield | 53.2731, -1.3491 | 53.2731, -1.3491 | 0.0 | inside |  |
| em-explore-park | area | Explore Park, Worksop | 53.3, -1.16 | not found | n/a | inside |  |
| tv-wilton | area | Wilton International, Redcar | 54.5895, -1.1123 | 54.5895, -1.1123 | 0.0 | inside |  |
| lcr-earlsfield-park | area | Near M57 Junction 2, Knowsley | 53.418, -2.865 | not found | n/a | inside |  |
| lcr-paddington-village | site | Paddington Village, Liverpool | 53.406, -2.9587 | 53.4060, -2.9587 | 0.0 | inside |  |
| lcr-watson-street | area | Canal Street, St Helens | 53.4505, -2.736 | 53.4504, -2.6498 | 5.7 | inside |  |
| lcr-bootle | area | Bootle Strand | 53.4465, -2.9935 | 53.4527, -2.9925 | 0.7 | inside |  |
| lcr-canning-place | site | The Strand, Liverpool | 53.4017, -2.9894 | 53.4046, -2.9930 | 0.4 | inside |  |
| lcr-huyton | area | Huyton, Knowsley | 53.4123, -2.8388 | 53.4114, -2.8382 | 0.1 | inside |  |
| lcr-kirkby | area | Kirkby, Knowsley | 53.4825, -2.893 | 53.4821, -2.8886 | 0.3 | inside |  |
| lcr-liverpool-waters | area | Liverpool Waterfront (north docks) | 53.4111, -2.9981 | 53.3992, -2.9918 | 1.4 | inside |  |
| lcr-prescot | area | Prescot | 53.429, -2.8048 | 53.4276, -2.8042 | 0.2 | inside |  |
| lcr-st-helens-town-centre | area | St Helens town centre | 53.4535, -2.7375 | 53.3199, -3.4900 | 52.1 | inside |  |
| lcr-woodside | area | Woodside, Birkenhead | 53.3955, -3.0086 | 53.3955, -3.0086 | 0.0 | 0.0 |  |
| lcr-dock-branch | area | Dock Branch, Birkenhead | 53.393, -3.028 | not found | n/a | inside |  |
| lcr-mallory-irvine | area | Birkenhead town centre | 53.392, -3.019 | not found | n/a | inside |  |
| lcr-daresbury-park | area | Daresbury Park, Halton | 53.3306, -2.644 | 53.3306, -2.6440 | 0.0 | inside |  |
| lcr-north-perimeter-road | area | Knowsley Business Park | 53.4911, -2.846 | 53.4616, -2.8626 | 3.5 | 0.2 |  |
| lcr-littlewoods | site | Littlewoods Building, Edge Lane | 53.4077, -2.9383 | 53.4077, -2.9383 | 0.0 | inside |  |
| lcr-mea-park | area | Beaufort Road, Birkenhead | 53.401, -3.048 | 53.4025, -3.0481 | 0.2 | inside |  |
| lcr-omega-west | area | Omega West, Bold, St Helens | 53.4081, -2.6766 | 53.4081, -2.6766 | 0.0 | inside |  |
| lcr-parkside-east | area | Parkside East, Newton-le-Willows | 53.455, -2.59 | 53.4461, -2.5846 | 1.1 | inside |  |
| lcr-haydock | area | Haydock Lane, Haydock | 53.4731, -2.6707 | 53.4731, -2.6707 | 0.0 | inside |  |
| lcr-southport-business-park | area | Southport Business Park | 53.627, -2.9877 | 53.6270, -2.9877 | 0.0 | inside |  |
| lcr-cowley-hill | area | Cowley Hill, St Helens | 53.4599, -2.747 | 53.4599, -2.7470 | 0.0 | inside |  |
| lcr-festival-gardens | area | Festival Gardens, Liverpool | 53.3723, -2.9543 | 53.3723, -2.9543 | 0.0 | inside |  |
| lcr-kings-dock | site | King's Dock, Liverpool | 53.3975, -2.991 | not found | n/a | inside |  |
| lcr-bromborough-mod | area | Old Hall Road, Bromborough | 53.3317, -2.9709 | 53.3325, -2.9682 | 0.2 | inside |  |
| bel-cdht | site | Ulster University Belfast campus | 54.603, -5.929 | 54.6047, -5.9293 | 0.2 | inside |  |
| bel-studio-ulster | site | Giant's Park, Belfast | 54.625, -5.913 | 54.6365, -5.9089 | 1.3 | inside |  |
| bel-digital-twin | area | Belfast Harbour | 54.613, -5.912 | 54.6317, -5.8908 | 2.5 | inside |  |
| bel-andbc-hub | area | Holywood | 54.637, -5.841 | 54.6404, -5.8362 | 0.5 | inside |  |
| bel-i4c | site | St Patrick's Barracks, Ballymena | 54.867, -6.27 | not found | n/a | inside |  |
| bel-bangor-waterfront | area | Bangor seafront | 54.665, -5.67 | not found | n/a | 0.0 |  |
| bel-carrickfergus | area | Carrickfergus | 54.714, -5.806 | 54.7136, -5.8073 | 0.1 | inside |  |
| bel-newry-city-centre | area | Newry city centre | 54.176, -6.339 | 54.3107, -6.3664 | 15.1 | inside |  |
| bel-royal-hillsborough | area | Royal Hillsborough | 54.462, -6.082 | 54.4628, -6.0831 | 0.1 | inside |  |
| bel-gobbins | site | The Gobbins, Islandmagee | 54.81, -5.7 | 54.7810, -5.7079 | 3.3 | inside | 3.3km from geocode |
| bel-mourne-gateway | area | Newcastle, County Down | 54.21, -5.92 | 54.2118, -5.8897 | 2.0 | inside |  |
| bel-lagan-bridge | site | River Lagan near Ormeau Park, Belfast | 54.59, -5.92 | not found | n/a | inside |  |
| bel-newry-relief-road | area | South of Newry | 54.16, -6.32 | 54.3255, -5.7215 | 43.0 | inside |  |
| sy-olympic-legacy-park | area | Sheffield Olympic Legacy Park | 53.3978, -1.4233 | 53.3978, -1.4233 | 0.0 | inside |  |
| sy-usid | area | Sheffield Business Park | 53.3957, -1.3826 | 53.3957, -1.3826 | 0.0 | inside |  |
| sy-m1-j37 | area | Dodworth, Barnsley | 53.5442, -1.532 | 53.5442, -1.5320 | 0.0 | inside |  |
| sy-m1-j36 | area | Hoyland, Barnsley | 53.5007, -1.4381 | 53.5007, -1.4381 | 0.0 | inside |  |
| sy-the-seam | area | County Way, Barnsley | 53.5561, -1.4797 | 53.5561, -1.4797 | 0.0 | inside |  |
| sy-goldthorpe | area | Goldthorpe, Barnsley | 53.5338, -1.3129 | 53.5338, -1.3129 | 0.0 | inside |  |
| sy-unity | area | Unity, near Stainforth | 53.596, -1.028 | not found | n/a | inside |  |
| sy-thorne-north | area | Thorne, Doncaster | 53.628, -0.935 | 53.6211, -0.9301 | 0.8 | inside |  |
| sy-doncaster-city-centre | area | Doncaster city centre | 53.523, -1.14 | 53.5220, -1.1399 | 0.1 | inside |  |
| sy-carcroft-hav | area | Carcroft Common, Doncaster | 53.5723, -1.1708 | not found | n/a | inside |  |
| tv-house-of-fraser | site | Linthorpe Road, Middlesbrough | 54.5745, -1.235 | 54.5690, -1.2393 | 0.7 | inside |  |
| tv-mands-middlesbrough | site | Linthorpe Road, Middlesbrough | 54.5752, -1.2355 | 54.5690, -1.2393 | 0.7 | inside |  |
| tv-northern-studios | area | Hartlepool town centre | 54.686, -1.213 | 54.6854, -1.2160 | 0.2 | inside |  |
| tv-boho-zone | area | Boho Zone, Middlesbrough | 54.577, -1.228 | not found | n/a | inside |  |
| tv-tees-central | area | Tees Marshalling Yards, Thornaby | 54.56, -1.27 | not found | n/a | inside |  |
| tv-darlington-economic-campus | area | Darlington town centre | 54.523, -1.548 | 54.5227, -1.5522 | 0.3 | inside |  |
| tv-stockton-waterfront | area | Stockton town centre | 54.564, -1.315 | 54.5390, -1.2904 | 3.2 | inside |  |
| tv-middlesbrough-station | site | Middlesbrough station | 54.579, -1.234 | 54.5789, -1.2347 | 0.0 | inside |  |
| tv-hartlepool-regeneration | area | Hartlepool | 54.685, -1.21 | 54.6857, -1.2094 | 0.1 | inside |  |
| tv-seah-wind | area | Teesworks, Redcar | 54.598, -1.13 | not found | n/a | inside |  |
| ccr-newport-semiconductor-hub | area | Imperial Park, Newport | 51.553, -3.045 | 51.5517, -3.0371 | 0.6 | inside |  |
| ccr-cardiff-parkway | area | St Mellons, east Cardiff | 51.527, -3.098 | 51.5220, -3.1363 | 2.7 | inside |  |
| ccr-callaghan-square | site | Callaghan Square, Cardiff | 51.4755, -3.176 | 51.4753, -3.1742 | 0.1 | inside |  |
| ccr-foundry | area | Newport | 51.551, -3.04 | 51.5719, -2.9752 | 5.0 | inside |  |
| ccr-aberthaw-tidal-lagoon | area | Aberthaw coast | 51.38, -3.39 | not found | n/a | 0.4 |  |
| gcr-place-and-growth | area | Westerhill, Bishopbriggs | 55.903, -4.224 | 55.9068, -4.1920 | 2.0 | inside |  |
| gcr-m77-corridor | area | Barrhead | 55.8, -4.392 | 55.8011, -4.3900 | 0.2 | inside |  |
| gcr-canal-north-gateway | area | Sighthill and Port Dundas, Glasgow | 55.871, -4.24 | not found | n/a | inside |  |
| gcr-collegelands-calton-barras | area | Calton and the Barras, Glasgow | 55.856, -4.237 | not found | n/a | inside |  |
| gcr-avenues | area | Glasgow city centre | 55.864, -4.256 | 55.8612, -4.2502 | 0.5 | inside |  |
| gcr-govan-partick-bridge | site | River Clyde, Govan | 55.8645, -4.3065 | not found | n/a | 0.0 |  |
| gcr-inchgreen | area | Inchgreen, Greenock | 55.942, -4.713 | 55.9420, -4.7171 | 0.3 | 0.0 |  |
| gcr-ocean-terminal | site | Ocean Terminal, Greenock | 55.948, -4.752 | 55.9538, -4.7657 | 1.1 | inside |  |
| gcr-inverkip | area | Inverkip | 55.905, -4.876 | 55.9061, -4.8724 | 0.3 | inside |  |
| gcr-a8-m8-corridor | area | Eurocentral, North Lanarkshire | 55.845, -3.985 | 55.8376, -3.9960 | 1.1 | inside |  |
| gcr-gartcosh-glenboig | area | Gartcosh and Glenboig | 55.889, -4.09 | not found | n/a | inside |  |
| gcr-pan-lanarkshire-orbital | area | Ravenscraig, Motherwell | 55.785, -3.935 | 55.7771, -3.9762 | 2.7 | inside |  |
| gcr-clyde-waterfront-renfrew | site | Renfrew Bridge | 55.88, -4.388 | 56.1356, -3.9329 | 40.1 | inside | 40.1km from geocode |
| gcr-cathkin-relief-road | area | Cathkin, Rutherglen | 55.804, -4.201 | 55.8044, -4.1900 | 0.7 | inside |  |
| gcr-greenhills-road | area | Greenhills Road, East Kilbride | 55.748, -4.205 | 55.7421, -4.1689 | 2.4 | inside |  |
| gcr-east-kilbride-town-centre | area | East Kilbride town centre | 55.764, -4.177 | 55.7623, -4.1825 | 0.4 | inside |  |
| gcr-slc-community-growth-areas | area | South Lanarkshire | 55.77, -4.05 | 55.5832, -3.8332 | 24.8 | inside |  |
| gcr-exxon-bowling | area | Bowling, West Dunbartonshire | 55.93, -4.48 | 55.9311, -4.4929 | 0.8 | inside |  |
| yny-olympia-park | area | Olympia Park, Barlby Road, Selby | 53.785, -1.055 | not found | n/a | inside |  |
| yny-selby-station-gateway | site | Selby station | 53.7826, -1.0647 | 53.7829, -1.0634 | 0.1 | inside |  |
| yny-eggborough | area | Eggborough, Selby | 53.712, -1.129 | 53.7016, -1.1544 | 2.0 | inside |  |
| yny-gascoigne-wood | area | Gascoigne Wood, Sherburn in Elmet | 53.778, -1.239 | not found | n/a | inside |  |
| yny-maltkiln | area | Near Cattal, between Harrogate and York | 53.985, -1.335 | not found | n/a | inside |  |
| yny-middle-deepdale | area | Eastfield, Scarborough | 54.258, -0.43 | 54.2286, -0.3675 | 5.2 | inside |  |
| yny-scarborough-business-park | area | Scarborough Business Park, Eastfield | 54.255, -0.415 | not found | n/a | inside |  |
| yny-york-station-gateway | site | York station | 53.958, -1.093 | 53.9590, -1.0941 | 0.1 | inside |  |
| yny-rail-innovation-hub | area | York Central | 53.962, -1.1 | 50.7492, -1.2765 | 357.4 | inside |  |
| yny-woodsmith | site | Woodsmith mine, near Whitby | 54.438, -0.6 | not found | n/a | inside |  |
| gm-wythenshawe | area | Wythenshawe town centre | 53.3802, -2.2638 | 53.3802, -2.2638 | 0.0 | inside |  |
| gm-stretford | area | Stretford town centre | 53.446, -2.309 | not found | n/a | inside |  |
| gm-new-carrington | area | Carrington, Trafford | 53.4184, -2.3752 | 53.4184, -2.3752 | 0.0 | inside |  |
| gm-park-avenue-northfold | area | Westhoughton, Bolton | 53.549, -2.52 | 53.5502, -2.5226 | 0.2 | inside |  |
| gm-sandhills-metrolink | site | Sandhills, Collyhurst, Manchester | 53.497, -2.2236 | 53.4970, -2.2236 | 0.0 | inside |  |
| gm-wigan-hindley-link | area | Between Wigan and Hindley | 53.537, -2.59 | not found | n/a | inside |  |
| gm-godley-green | area | Godley, Hyde | 53.4522, -2.0556 | 53.4522, -2.0556 | 0.0 | inside |  |
