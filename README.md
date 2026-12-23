# YouTube Mastery Course (ek link = ek device)

## Upload karne se pehle
1. `public/index.html` mein `APNA_TELEGRAM_USERNAME` badlo.
2. `public/policy.html` mein apna contact (email/phone) likho.

## GitHub
1. ZIP extract karo (laptop par aasan hai).
2. GitHub par **New repository** banao aur **Private** rakho (public hui to course koi bhi padh lega).
3. **Add file > Upload files** mein folder ke ANDAR ki saari files aur folders drag karo, phir Commit.
   `netlify.toml` sabse upar (root) par dikhni chahiye.

## Netlify
1. **Add new project > Import an existing project > GitHub**, apni repo chuno.
   Drag-and-drop (Netlify Drop) se mat karo: usse link-lock nahi chalega.
2. Settings `netlify.toml` se khud aa jayengi.
3. **Environment variables** mein `ADMIN_PASSWORD` banao (lambi password).
4. Deploy karo. Variable baad mein daala ho to **Trigger deploy** dobara karo.

## Student ko link dena
`https://AAPKI-SITE.netlify.app/admin.html` kholo, password aur naam daalo, **Naya link banao**.
Har student ke liye alag link. Phone badle ya browser data delete ho to **Device reset**.

## Course badalna
Sirf `content/course.html` edit karke commit karo. Netlify khud naya version bana dega.

## Test
Link phone par kholo, button dabao, page band karke dobara kholo (chalna chahiye).
Wahi link laptop par kholo ("pehle hi use ho chuka" aana chahiye).
