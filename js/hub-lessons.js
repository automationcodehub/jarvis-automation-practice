export const courses = {
  'programming/javascript': {
    overview:'JavaScript adds behavior to web pages. This starter path follows a small shopping cart from values to decisions and event handling.',
    prerequisites:'A browser and basic familiarity with HTML are enough for this path.',
    setup:'Open your browser developer tools and choose Console. Type examples yourself using dummy data. The event example can be used in a local HTML page with a button that has id="add-to-cart".',
    advantages:'JavaScript runs in the browser and connects directly to page events.',
    limitations:'Dynamic types can hide mistakes until runtime. Browser features can behave differently across environments.',
    comparison:'HTML describes structure, CSS controls presentation, and JavaScript changes behavior and state.',
    practices:'Use clear names, validate types at boundaries, and test state changes independently of rendering.',
    topics:[
      {
        id:'values-and-variables',title:'Values and Variables',level:'Beginner',
        overview:'A variable names a value so the rest of the program can use it.',
        concepts:['Use const when you will keep the same binding and let when you need to reassign it.','A number and a string can look similar but behave differently. Use Number to convert known numeric text.'],
        diagram:['Input text','Convert to a number','Calculate total','Display result'],
        syntax:'const quantity = Number("3");',
        code:'const price = 120;\nconst quantity = Number("3");\nconst total = price * quantity;\nconsole.log(total); // 360',
        scenario:'A cart receives quantity as text from a form. Convert it before calculating the total.',
        exercise:{label:'Cart quantity',prompt:'Enter a whole quantity from 1 to 10. Each item costs 120 demo credits.',kind:'quantity'},
        memory:'Name it, check its type, then use it.',
        interview:['When should you use let?','Use let when the variable must be reassigned later.'],
        assignment:'Change the example to use a price of 75. Check the totals for quantities 1, 5 and 10.',
        quiz:{question:'What does Number("3") return?',options:['The string "3"','The number 3','The number 0'],correct:1,explanation:'Number converts numeric text into a number.'},
        troubleshooting:'If you see NaN, inspect the input value and reject empty or nonnumeric input before doing arithmetic.'
      },
      {
        id:'conditions',title:'Conditions and Boundaries',level:'Intermediate',
        overview:'Conditions describe when an action is allowed. Boundary tests cover the values just below, at and above a threshold.',
        concepts:['An if statement runs its block when its condition is true.','A minimum threshold that includes the boundary uses >=.'],
        diagram:['Read subtotal','Compare against 500','Choose delivery fee'],
        syntax:'const eligible = subtotal >= 500;',
        code:'const subtotal = 500;\nlet deliveryFee = 40;\nif (subtotal >= 500) {\n  deliveryFee = 0;\n}\nconsole.log(deliveryFee); // 0',
        scenario:'A store waives the delivery fee at 500 demo credits. The QA team tests 499, 500 and 501.',
        exercise:{label:'Subtotal',prompt:'Enter a whole subtotal from 0 to 10000. Delivery is free at 500 and above.',kind:'threshold'},
        memory:'Test just below, exactly at, and just above.',
        interview:['Why test exactly 500?','An accidental > in place of >= changes the outcome at the threshold.'],
        assignment:'Add a second threshold for a priority delivery option and list four test cases.',
        quiz:{question:'Which subtotal is at the free-delivery boundary?',options:['499','501','500'],correct:2,explanation:'The rule includes 500 and all larger values.'},
        troubleshooting:'If a boundary fails, check the comparison operator and confirm the units of the values you compare.'
      },
      {
        id:'events-and-state',title:'Events and State',level:'Advanced',
        overview:'An event signals an interaction. A handler can update state and then render that state.',
        concepts:['Attach an event listener once for the lifetime of the control.','Keep the data that represents the current state separate from the displayed label.'],
        diagram:['Button click','Update quantity','Render label'],
        syntax:'button.addEventListener("click", handler);',
        code:'const button = document.querySelector("#add-to-cart");\nlet quantity = 0;\nbutton.addEventListener("click", () => {\n  quantity += 1;\n  button.textContent = "Cart quantity: " + quantity;\n});',
        scenario:'A cart badge should update once per click. A repeated listener could make it increment twice.',
        exercise:{label:'Add one item',prompt:'Click three times, observe the count, then reset the exercise.',kind:'counter'},
        memory:'Event, state, render.',
        interview:['Why keep click handling and rendering separate?','You can test the state change independently and reuse rendering when the same state changes elsewhere.'],
        assignment:'Add a rule that stops the count at 10 and display a useful message at the limit.',
        quiz:{question:'What should a click handler update before rendering the label?',options:['The underlying quantity','The HTML title','The page URL'],correct:0,explanation:'The label should reflect the underlying quantity.'},
        troubleshooting:'If the handler runs more than once, check whether the listener was registered repeatedly.'
      }
    ]
  },
  'testing/manual-testing': {
    overview:'Manual testing compares a product against its requirements and records any difference a team can reproduce.',
    prerequisites:'Read a short requirement and identify measurable inputs and outputs.',
    setup:'Open the exercise below or use the existing Manual Testing and Bug Challenges module. Both run in the browser.',
    advantages:'A person can explore unexpected paths and judge clarity and usability.',
    limitations:'Repeated checks take time and can vary between testers.',
    comparison:'Manual exploration helps discover new failures. Automation helps repeat stable checks.',
    practices:'Record the environment and exact steps. Describe the actual result and the expected requirement separately.',
    topics:[
      {
        id:'boundary-analysis',title:'Boundary Value Analysis',level:'Beginner',
        overview:'Boundary value analysis tests where a range starts and ends.',
        concepts:['For an inclusive range from 1 to 10, check 0, 1, 2 and 9, 10, 11.','A fraction is a separate input class when the requirement accepts whole numbers.'],
        diagram:['Read the range','Choose edge values','Compare results','Record evidence'],
        syntax:'Given a whole quantity from 1 through 10\nWhen I submit 10\nThen the quantity is accepted',
        code:'function acceptsQuantity(value) {\n  return Number.isInteger(value) && value >= 1 && value <= 10;\n}',
        scenario:'A warehouse order accepts a whole quantity between 1 and 10. The team wants a small set of tests that detects off-by-one errors.',
        exercise:{label:'Order quantity',prompt:'Check whether a whole value from 1 to 10 is accepted by this client-side reference validator.',kind:'boundary'},
        memory:'Check the neighbor, the edge and the next neighbor.',
        interview:['How do boundaries and equivalence partitions work together?','Partitions group inputs by expected behavior. Boundaries test where one partition meets another.'],
        assignment:'Write a defect report using a valid upper-bound value that the linked Bug Challenges exercise intentionally rejects.',
        quiz:{question:'Which set targets the upper boundary of the 1–10 range?',options:['1, 2, 3','3, 6, 8','9, 10, 11'],correct:2,explanation:'The set contains the upper edge and its two nearest integer neighbors.'},
        troubleshooting:'If results differ on machines, record the browser version and establish the exact value submitted.'
      },
      {id:'test-design',title:'Test Case Design',level:'Intermediate',status:'In Development'},
      {id:'defect-triage',title:'Defect Triage',level:'Advanced',status:'Coming Soon'}
    ]
  }
};
