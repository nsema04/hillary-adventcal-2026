const adventDays = [
    {
        date: 1,
        title: "A Wonderful Hike",
        content: `
            <img src="images/hike.JPG" class="popup-image" alt="Our hike on Knox Mountain">
            <p>
                A wonderful hike on Knox Mountain.
                You looked so beautiful, and it made me so
                happy to do more hobbies with you!😁
            </p>
        `
    },

    {
        date: 2,
        title: "The Corral",
        content: `
            <img src="images/corral.JPG" class="popup-image" alt="Our time at the corral">
            <p>
                A fun time at the corral!
                We had just officially started dating,
                I love thinking back to how it all began and how you kidnapped me!🥰
            </p>
        `
    },

    {
        date: 3,
        title: "A happy moment in Hillary's house",
        content: `
            <img src="images/mirror.jpg" class="popup-image" alt="Me and my beautiful girlfriend">
            <p>
                I loved hanging out at your place, it always felt like such a safe and cozy place to me.
                Taking pictures together was always so fun in front of your mirror!🥰
            </p>
        `
    },

    {
        date: 4,
        title: "Beach Day",
        content: `
             <img src="images/beach.jpg" class="popup-image" alt="Me and my beautiful girlfriend at the beach">
            <p>
               A fun summer beach day! I loved how we always found so many fun things to do in the summer. 
               Your summer activity lists are my favourite, and I love your hustle to hobbymax! 😁
            </p>
        `
    },

    {
        date: 5,
        title: "Halloween Together",
        content: `
            <img src="images/halloween.JPG" class="popup-image" alt="A happy halloween together">
            <p>
                We had the cutest Halloween costume ever! It was so exciting for me to do a costume together with you,
                you really made my Halloween special. You looked absolutely adorable!❤️
            </p>
        `
    },

    {
        date: 6,
        title: "A Present For You",
        content: `
            <img src="images/IMG_2739.jpeg" class="popup-image" alt="A present for my beautiful lady! ">
            <p>
                I got this present for you from the bookstore and delivered it when you were running your booth!
                I will always go out of my way to treat you and make you feel special, you deserve it my love!❤️
            </p>
        `
    },

    {
        date: 7,
        title: "A Tasty Meal on the Patio",
        content: `
            <img src="images/IMG_0360.JPG" class="popup-image" alt="A and W! ">
            <p>
                We had some amazing meals on your patio, I loved being with you with that beautiful view in the background!
                However you are much more beautiful than any view in the world!❤️
            </p>
        `
    },

    {
        date: 8,
        title: "An Amazing Book Day!",
        content: `
            <img src="images/IMG_1230.JPG" class="popup-image" alt="A book for my beautiful lady! ">
            <p>
                I remember we had such a fun time at the mall! I miss shopping with you lots, you always know the best deals baby!
                You are the most fun person in the world to be at the mall with❤️
            </p>
        `
    },

    {
        date: 9,
        title: "Ice Cream Together After our Date!",
        content: `
            <img src="images/IMG_2479.JPG" class="popup-image" alt="Ice cream after a wonderful date! ">
            <p>
                Parlour Ice Cream together after a fun date at Earls! Baby I love taking you out on dates with all my heart.
                I seriously have an addiction to treating you...😂 I just love spending time with you and being able to do things for you, I love you❤️
            </p>
        `
    },

    {
        date: 10,
        title: "Meeting the Monopoly Man Together! ",
        content: `
        <img src="images/IMG_6157.jpeg" class="popup-image" alt="A fun trip to Galaxyland! ">
            <p>
                I had so much fun on our trip to Edmonton, we really did so kany things! It was also crazy
                meeting the Monopoly Man, I honestly felt like a kid again when we were at Galaxyland❤️!
            </p>
        `
    },

    {
        date: 11,
        title: "A Tasty Strawberry Milshake Run!",
        content: `
            <img src="images/IMG_1177.JPG" class="popup-image" alt="A fun trip to get a milshake! ">
            <p>
                We went on so many different snack, food, and grocery runs, but I remember how special it was to get a milkshake and relax with you❤️.
                Being with you is my favourite thing in the world and I miss you so much pookie! Good luck on your exam today!
            </p>
        `
    },

    {
        date: 12,
        title: "Enjoying Some Kool Aid Together!",
        content: `
            <img src="images/IMG_1318.JPG" class="popup-image" alt="A fun night in with a tasty drink! ">
            <p>
                You always had such fun snacks and drinks at your place, It made me so happy how you always wanted to take care of me at your house.
                I love all of those nights where we'd hang out, snack, put something funny on your laptop, and just be together. You make me so happy my lovely❤️.
            </p>
        `
    },

    {
        date: 13,
        title: "Moo Moo Merritt!",
        content: `
            <img src="images/IMG_8015.HEIC" class="popup-image" alt="Moo Moo Merritt! ">
            <p>
                I had such a fun road trip to Vancouver with for your our concert trip! I remember being thrilled about even getting Moo Moo Merritt!
                I always have the most fun trips and days whenever I am with you❤️!
            </p>
        `
    },

    {
        date: 14,
        title: "Post Burger King Run Kiss!",
        content: `
        <img src="images/IMG_4786.jpeg" class="popup-image" alt="Burger King Run! ">
            <p>
                We looked so good in our burger king crowns, it was so much fun to pick them up🥰!
                I also really like this photo of us heheheheh, you look beautiful my love❤️!
            </p>
        `
    },

    {
        date: 15,
        title: "Ice Skating Date!",
        content: `
        <img src="images/IMG_3086.jpeg" class="popup-image" alt="Ice Skating! ">
            <p>
                Ice skating was so much fun with you baby! I am dying to go again one day!
                This was such a fun day, we did so many things together and had so much fun skating❤️😁!
            </p>
        `
    },

    {
        date: 16,
        title: "Apple Picking at Davison Orchards!",
        content: `
        <img src="images/IMG_6293.jpeg" class="popup-image" alt="Apple Picking! ">
            <p>
                Our day at Davison Orchards was so much fun! Fall and Winter are my favourite times of the year, and you make both of them so much more fun!❤️
                I love you and all the fun activities and festivities we do together my love❤️!
            </p>
        `
    },

    {
        date: 17,
        title: "The Best Bun Mum Ever!",
        content: `
        <img src="images/IMG_4713.jpeg" class="popup-image" alt="Bun parents! ">
            <p>
                Two parents with their beautiful child😁❤️ You are such an amazing bun mum baby, you took the best care of Bunny!
                I know your allergies caused a lot of pain, but you were truly the best bun mum in the world by caring for him and making sure he could still binky happily❤️!
            </p>
        `
    },

    {
        date: 18,
        title: "Hillary's Graduation!",
        content: `
        <img src="images/IMG_4523.jpeg" class="popup-image" alt="Hillary Graduation! ">
            <p>
                Your graduation day! It was so fun when our families went out for dinner😁❤️!
You absolutely cooked through your degree, and you're going to cook through Law school too!💪❤️
            </p>
        `
    },

    {
        date: 19,
        title: "Deadpool and Wolverine!",
        content: `
        <img src="images/IMG_7158.jpeg" class="popup-image" alt="Deadpool and Wolverine! ">
            <p>
                I had such a fun time at Deadpool and Wolverine with you and my family! 
                I still think it's hilarious that Dale was there😂❤️!
            </p>
        `
    },

    {
        date: 20,
        title: "A Lovely Walk Through Edmonton!",
        content: `
        <img src="images/IMG_6108.jpeg" class="popup-image" alt="A walk in Edmonton! ">
            <p>
                I think about our Edmonton trip all the time, it was so special being with you, and on a trip!
                That trip wouldn't have been possible without your professional planning❤️!
            </p>
        `
    },

    {
        date: 21,
        title: "Best Girlfriend Ever!",
        content: `
        <img src="images/IMG_3566.jpeg" class="popup-image" alt="Best girlfriend ever! ">
            <p>
                Baby you are the best girlfriend in the whole world, I remember when you got me GNX for valentines day🥰.
                Your gifts and suprises are always on another level baby❤️! I love you!
            </p>
        `
    },

    {
        date: 22,
        title: "The End of An Amazing Summer Trip!",
        content: `
        <img src="images/IMG_6682.jpeg" class="popup-image" alt="Best trip ever! ">
            <p>
               It was such a sad day when you had to return home to Yellowknife, that was an incredible time together❤️!
               I always love making itineraries and planning so many idess to do together🥰!
            </p>
        `
    },

    {
        date: 23,
        title: "Seashell Hunting!",
        content: `
        <img src="images/IMG_8176.jpeg" class="popup-image" alt="Seashell Hunting in Vancouver! ">
            <p>
                Baby you have the absolute best ideas for things to do, Seashell hunting was so much fun! I still have all those shells we found❤️!
                Your passion for trying new things and expanding your hobbies is such a wonderful thing baby girl, you make life so exciting🥰.
            </p>
        `
    },

    {
        date: 24,
        title: "The Love of My Life",
        content: `
        <img src="images/IMG_2939.jpeg" class="popup-image" alt="You are the love of my life! ">
            <p>
                Merry Christmas Eve Baby! I love our professional photos so much, it seemed like the obvious choice for the final day🥰.
                I love you so much Hillary, I hope you are having a very special and magical Christmas Eve, and I can't wait to wish yoh a Merry Christmas 🎄❤️!
            </p>
        `
    }
];


const calendar = document.getElementById("calendar");

const overlay = document.getElementById("overlay");
const closeButton = document.getElementById("closeButton");

const popupDay = document.getElementById("popupDay");
const popupTitle = document.getElementById("popupTitle");
const popupContent = document.getElementById("popupContent");


/*
    Get today's date.

    We use the day of the month because
    this is an advent calendar.
*/

const today = new Date();
const currentDay = today.getDate();


/*
    Create all 24 calendar doors.
*/

adventDays.forEach((day) => {

    const dayElement = document.createElement("div");

    dayElement.classList.add("day");

    const isUnlocked = day.date <= currentDay;

    if (!isUnlocked) {
        dayElement.classList.add("locked");
    }

    dayElement.innerHTML = `
        <div class="day-number">${day.date}</div>

        <div class="day-text">
            ${isUnlocked ? "Open" : "Locked"}
        </div>

        ${
            !isUnlocked
                ? `<div class="lock">🔒</div>`
                : ""
        }
    `;


    /*
        Only allow the user to click
        days that have been unlocked.
    */

    if (isUnlocked) {

        dayElement.addEventListener("click", () => {

            popupDay.textContent = `DAY ${day.date}`;

            popupTitle.textContent = day.title;

            popupContent.innerHTML = day.content;

            overlay.classList.remove("hidden");

        });

    }

    calendar.appendChild(dayElement);

});


/*
    Close popup.
*/

closeButton.addEventListener("click", () => {
    overlay.classList.add("hidden");
});


/*
    Clicking outside the popup also closes it.
*/

overlay.addEventListener("click", (event) => {

    if (event.target === overlay) {
        overlay.classList.add("hidden");
    }

});
