const categories = [
  {
    "name": "Money",
    "outcomes": [
      [
        "Tab Closed",
        "Close the shopping tab. You know which one."
      ],
      [
        "Bank Balance Bravery",
        "You looked at your bank balance. The council recognizes your courage."
      ],
      [
        "Free Shipping Trap",
        "You may spend zero dollars to save zero dollars on shipping."
      ],
      [
        "Pantry Payday",
        "Dinner from the pantry counts as finding money in an old coat."
      ],
      [
        "The Twenty-Four-Hour Rule",
        "Put it on tomorrow's list. Tomorrow can decide whether it still wants a tiny waffle iron."
      ],
      [
        "Coupon Courage",
        "A discount on something you never wanted is allowed to expire."
      ],
      [
        "Subscription Séance",
        "Summon your recurring charges. See which one you forgot was still alive."
      ],
      [
        "Budget Plot Armor",
        "Write down the next bill due. One less villain can sneak up on you."
      ],
      [
        "The Fancy Jar",
        "The real luxury was the perfectly good jar you already owned."
      ],
      [
        "Small Change Society",
        "Put a little aside if you can. Small numbers are allowed in the club."
      ],
      [
        "Leftover Dividend",
        "Today's lunch has been sponsored by yesterday's dinner."
      ],
      [
        "Cart Vacation",
        "Your cart is going on a short retreat. You may visit it tomorrow."
      ],
      [
        "Free Afternoon",
        "Find one thing you can enjoy today that costs exactly nothing."
      ],
      [
        "Receipt Detective",
        "Look at one recent purchase. Would you happily buy it again?"
      ],
      [
        "Library Luxury",
        "May your next good read be paid for with a library card."
      ]
    ]
  },
  {
    "name": "Adulting",
    "outcomes": [
      [
        "Tea and No Business",
        "Make a cup of tea and mind your own business. That's the whole assignment."
      ],
      [
        "Laundry Amnesty",
        "A clean laundry basket can serve as a dresser for one more day."
      ],
      [
        "The Five-Minute Fix",
        "Set a five-minute timer and choose one tiny chore. Stop when it rings."
      ],
      [
        "Responsible Enough",
        "You remembered one thing today. The other things may submit a reminder."
      ],
      [
        "Dinner Has Appeared",
        "Toast with toppings is dinner when dinner is toast with toppings."
      ],
      [
        "Dishwater Diplomacy",
        "Wash the mug you want tomorrow. Leave the negotiations with the rest for later."
      ],
      [
        "Mystery Drawer",
        "Pick one item from the junk drawer and give it a home. The drawer can keep its other secrets."
      ],
      [
        "The Fridge Audit",
        "Find the oldest thing you actually want to eat and give it a starring role."
      ],
      [
        "Future You's Favor",
        "Set out one thing you'll need in the morning."
      ],
      [
        "Three Socks",
        "Find two matching socks. The third may pursue independent interests."
      ],
      [
        "Calendar Courage",
        "Put the appointment on the calendar while you're still thinking about it."
      ],
      [
        "Water Break",
        "Fill a glass before taking on the next thing."
      ],
      [
        "Tiny Tidy",
        "Clear one corner of a counter. The other corners can wait their turn."
      ],
      [
        "Inbox Intermission",
        "Reply to the easiest message on your list and move on."
      ],
      [
        "One Bag Out",
        "Put the donations by the door so they have a fighting chance of leaving."
      ]
    ]
  },
  {
    "name": "Treat Yourself",
    "outcomes": [
      [
        "The Good Mug",
        "Use the mug you usually save. Today qualifies."
      ],
      [
        "Bakery Bylaw",
        "A warm pastry deserves a chair and your full attention."
      ],
      [
        "Fancy Napkin Day",
        "Use the pretty napkin with an ordinary lunch."
      ],
      [
        "Tiny Book Club",
        "Read ten pages of whatever you actually want to read."
      ],
      [
        "Good Pillow Privileges",
        "Fluff the best pillow and claim it for the evening."
      ],
      [
        "Hot Drink, Hot",
        "Drink your tea while it's still hot. Whatever needs doing can hold for five minutes."
      ],
      [
        "The Last Cookie",
        "You have first refusal on the last cookie."
      ],
      [
        "Playlist for One",
        "Play the song you secretly hoped would come on."
      ],
      [
        "The Soft Clothes Decree",
        "Change into the softest thing you own as soon as you can."
      ],
      [
        "Dessert Plate Debut",
        "Put your snack on the nice plate."
      ],
      [
        "Neighborhood Holiday",
        "Take the scenic way home if you've got the time."
      ],
      [
        "Solo Matinee",
        "Pick what to watch without taking a vote."
      ],
      [
        "Candle Hour",
        "Light the candle you've been saving while you're there to enjoy it."
      ],
      [
        "Blanket Claim",
        "You have dibs on the soft blanket and the good end of the couch."
      ],
      [
        "Afternoon Treat",
        "Put a little something you look forward to between two ordinary errands."
      ]
    ]
  },
  {
    "name": "Plot Twist",
    "outcomes": [
      [
        "Better Than You Think",
        "You're actually doing better than you think."
      ],
      [
        "A Canceled Plan",
        "The time you just got back is yours. You can leave it blank."
      ],
      [
        "The Wrong Turn",
        "The errand detour gave you an extra song in the car."
      ],
      [
        "The Lost List",
        "You forgot the list and still remembered the important thing."
      ],
      [
        "Snack Emergency Averted",
        "There was one good snack left. History will remember this."
      ],
      [
        "Quiet Ending",
        "The awkward thing you replayed all day has already left everyone else's mind."
      ],
      [
        "A Change of Plans",
        "The old plan did its job. It got you far enough to see a better one."
      ],
      [
        "The Expired Deadline",
        "The imaginary deadline you gave yourself has officially expired."
      ],
      [
        "The Forgotten Pocket",
        "Check your coat pockets. Past You sometimes leaves excellent surprises."
      ],
      [
        "No Second Trip",
        "The thing you went back for was already in your bag."
      ],
      [
        "A Different Finish",
        "You stopped after one small step. That was all the day needed."
      ],
      [
        "The Clean-Sheet Reveal",
        "You made the bed this morning and forgot. Tonight you get to be surprised."
      ],
      [
        "The Quiet Phone",
        "For one lovely minute, everyone who needed you figured it out."
      ],
      [
        "The Reroute",
        "You changed your mind in time to enjoy the rest of the afternoon."
      ],
      [
        "The Easy One",
        "The task you were avoiding took three minutes. Take the rest of the hour back."
      ]
    ]
  },
  {
    "name": "Wildcard",
    "outcomes": [
      [
        "Office Promotion",
        "You've been promoted to Director of Doing the Bare Minimum."
      ],
      [
        "Official Diagnosis",
        "Too many responsibilities, not enough snacks. The council prescribes a snack break."
      ],
      [
        "Household Oracle",
        "Ask the houseplant what to do next. Give its silence the consideration it deserves."
      ],
      [
        "Weather Report",
        "Heavy sighs are expected around four. Clearing after snacks."
      ],
      [
        "Kitchen Bingo",
        "Spot three things you own in duplicate. Let one pair compete for cupboard space."
      ],
      [
        "The Royal Wave",
        "Wave majestically at your reflection on the way past."
      ],
      [
        "Rogue Bookmark",
        "Open a book at random. The first sentence is your fortune's footnote."
      ],
      [
        "The Spoon Council",
        "Use your favorite spoon. The other spoons know what they did."
      ],
      [
        "Theme Music",
        "Give your next errand a dramatic soundtrack."
      ],
      [
        "Curator's Pick",
        "Move one little thing you love somewhere you'll see it more often."
      ],
      [
        "The Sock Oracle",
        "Whichever sock goes on first is in charge today."
      ],
      [
        "Pocket Parade",
        "Find the oddest harmless object in your bag and give it a grand title."
      ],
      [
        "Unofficial Holiday",
        "Declare today National Leave One Thing Until Tomorrow Day."
      ],
      [
        "The Dramatic Exit",
        "Close one browser tab as if you're ending a very long meeting."
      ],
      [
        "Emergency Compliment",
        "Tell the nearest inanimate object it's doing a lovely job."
      ]
    ]
  },
  {
    "name": "Life Advice",
    "outcomes": [
      [
        "Nothing to Monetize",
        "You're allowed to enjoy things without monetizing them."
      ],
      [
        "Ask a Smaller Question",
        "Try asking what would make the next ten minutes easier."
      ],
      [
        "Put It Where You Look",
        "Give the keys a home where your eyes already go."
      ],
      [
        "The Second Draft",
        "Send the plain version. It usually sounds more like you."
      ],
      [
        "Check the Basics",
        "Before you rethink your whole life, see whether you need lunch."
      ],
      [
        "Leave a Little Room",
        "Put one blank spot on the calendar and let it stay blank."
      ],
      [
        "Borrow a Shortcut",
        "Ask someone how they do the thing. You may save yourself three experiments."
      ],
      [
        "Define Done",
        "Decide what finished looks like before you start polishing."
      ],
      [
        "When in Doubt, Sit",
        "A brief sit can make the next decision a little less dramatic."
      ],
      [
        "Good Advice Discount",
        "You can take the part of the advice that fits and leave the rest."
      ],
      [
        "The Loud List",
        "Write down what's making noise in your head. Pick just one thing from it."
      ],
      [
        "The Polite Pause",
        "“Let me get back to you” is a complete first answer."
      ],
      [
        "Start Where You Are",
        "Use the supplies you own and the time you have."
      ],
      [
        "A Little Air",
        "Step outside for a minute if you can. Notice what the air feels like."
      ],
      [
        "Ask for the Hand",
        "Tell someone exactly what would help. One clear request is enough."
      ]
    ]
  },
  {
    "name": "Small Wins",
    "outcomes": [
      [
        "The Clean Fork",
        "You opened the drawer and found the fork you needed. A small miracle."
      ],
      [
        "Banked Courage",
        "You checked the thing you'd been avoiding. That counts on its own."
      ],
      [
        "One Thing Down",
        "Cross off one thing you did today, even if it never made the list."
      ],
      [
        "The Reply Arrived",
        "You answered the message. It can stop taking up a chair in your head."
      ],
      [
        "Hot Coffee Achievement",
        "You finished a hot drink before it cooled. The record books have been updated."
      ],
      [
        "The Clean Towel",
        "Tomorrow you gets a fresh towel. That's a pretty good gift."
      ],
      [
        "Left on Time",
        "You walked out with enough time to spare. Enjoy the unfamiliar sensation."
      ],
      [
        "The Bag Remembered",
        "You brought the reusable bags all the way into the store."
      ],
      [
        "Two Minutes Early",
        "You have two minutes of your own. Spend them however you like."
      ],
      [
        "A Plant Still Lives",
        "Somewhere in your home a leaf is thriving under your supervision."
      ],
      [
        "The Appointment Made",
        "You did the calling part. That's often the whole mountain."
      ],
      [
        "Enough for Tomorrow",
        "You made extra. Tomorrow's lunch is already sitting down."
      ],
      [
        "Keys Located",
        "You knew where your keys were on the first try. Please accept this imaginary medal."
      ],
      [
        "The Honest Boundary",
        "You said what you could realistically do. That made life easier."
      ],
      [
        "Before the Alarm",
        "You caught one little problem before it got loud. Take the win."
      ]
    ]
  },
  {
    "name": "Permission Slip",
    "outcomes": [
      [
        "Permission Granted",
        "You are officially excused from unnecessary drama.",
        "Enjoy your tea. Let the circus manage itself."
      ],
      [
        "Laundry Can Wait",
        "Ignore the laundry for tonight. It isn't going anywhere."
      ],
      [
        "The Quiet Exit",
        "You're allowed to leave when you're ready to go."
      ],
      [
        "Good Enough Granted",
        "This is your permission to finish the thing at good enough."
      ],
      [
        "Reply Tomorrow",
        "A message can wait while you finish your dinner."
      ],
      [
        "Hobby Without Homework",
        "You may be a beginner for as long as it's fun."
      ],
      [
        "No Explanation Due",
        "You can decline with a simple “thanks for thinking of me.”"
      ],
      [
        "Rest Approved",
        "Sit down before everything is finished. Everything was never going to be finished."
      ],
      [
        "Plan B Accepted",
        "Change the plan if your energy changed first."
      ],
      [
        "Leftovers Authorized",
        "You may enjoy the same good dinner twice."
      ],
      [
        "Unproductive Afternoon",
        "Put a little time aside with no goal attached."
      ],
      [
        "Return to Sender",
        "You may hand back a responsibility you never volunteered for."
      ],
      [
        "Early Night Pass",
        "Go to bed early just because it sounds nice."
      ],
      [
        "Leave the Last Step",
        "Save one harmless chore for tomorrow and end your evening here."
      ],
      [
        "The Unfinished Book",
        "If the book feels like homework, you may stop reading it."
      ]
    ]
  }
];
