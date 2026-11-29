import re, sys, os, time, urllib.request, html
out=sys.argv[1]
paths="""/Bhagavan/Ramana-Mahrshi /Bhagavan/early-life /Bhagavan/death-life /Bhagavan/journey-home /Bhagavan/at-arunachala /Bhagavan/ramanasramam /Bhagavan/sri-ramana-maharshi-timeline
/Arunachala/arunachala-hill /Arunachala/walking-around-the-hill /Arunachala/power-of-arunachala
/Teachings/introduction-to-teachings /Teachings/instructions /Teachings/grace /Teachings/hymns /Teachings/gems
/Satsangh/what-is-satsangh /Satsangh/organizing-a-satsangh /Satsangh/satsangh-centres /Satsangh/saranagathi-email-subscription
/Ashram/welcomes-to-sri-ramanasramam /Ashram/ashram-at-a-glance /Ashram/visiting-us /Ashram/activities /Ashram/accommodation /Ashram/calendar /Ashram/contact
/Resources/english-tamil /Resources/ramanasramam-bookstall /Resources/Audios/audios /Resources/videos /Resources/photo-galleries /Resources/radio-station /Resources/books-search /Resources/parayana-web-app /Resources/mountain-path /Resources/saranagati-enewsletter /Resources/maha-kumbhabhishekam-2025 /Resources/resource-centre /Resources/etiquette-around-arunachala /Resources/privacy-policy-2 /Resources/technical-support-or-bug-reporting /Resources/ashtavakra-gita /compliance""".split()
for p in paths:
    fn=os.path.join(out, p.strip('/').replace('/','__')+'.html')
    if os.path.exists(fn): continue
    try:
        req=urllib.request.Request('https://www.gururamana.org'+p, headers={'User-Agent':'Mozilla/5.0 (site redesign crawler)'})
        data=urllib.request.urlopen(req, timeout=30).read()
        open(fn,'wb').write(data); print(len(data), p)
    except Exception as e: print('ERR', p, e)
    time.sleep(0.4)
