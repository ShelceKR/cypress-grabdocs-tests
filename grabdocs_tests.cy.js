describe('GrabDocs Test Suite', () => {

  // 1. SET YOUR LOGIN DETAILS HERE
  const userEmail = 'rkshelce@gmail.com'; 
  const userPassword = 'Polo1234';      

  beforeEach(() => {
    // This logs you in and takes you to the forms page before every test
    cy.visit('https://app.grabdocs.com/login');
    cy.get('input[name="username"]').type(userEmail);
    cy.get('input[name="password"]').type(userPassword);
    cy.get('button[type="submit"]').click();
    cy.pause();
    cy.url().should('include', '/upload');
  });

  it('Creates a Blank Form, sets Event Details, and adds a field', () => {
    // 1. Navigate to Quick Forms
    cy.visit('https://app.grabdocs.com/forms'); 

    // 2. Click 'Blank Form' to start fresh
    cy.contains('Blank Form').click({ force: true });
    cy.wait(1000);

    //EVENT DETAILS

    // 3. Rename "Untitled Form" to "Grab Docs Test"
    cy.get('input[value*="Untitled Form"], [placeholder*="Untitled Form"]')
      .first()
      .click({ force: true })
      .clear({ force: true })
      .type('Grab Docs Test');

    // 4. Fill in Date, Time, Location
    cy.get('input[type="date"]').type('2026-04-16');
    cy.get('input[type="time"]').type('10:00');
    cy.get('input[placeholder="Address or venue"]')
      .clear({ force: true })
      .type('COSC - Room 207', { delay: 50 });

  
    // 5. Select a field from the bottom dock (using the Signature field as an example)
    // This matches the bottom bar in your third screenshot
    cy.get('button').contains('Signature').scrollIntoView().click({ force: true });

    // 6. Save and Preview
    cy.get('button[aria-label="Save field changes"]').click({ force: true });
    cy.get('button[aria-label="Close panel"]').click({ force: true });

   // 1. Target the Section Title inside the canvas
    cy.get('input[placeholder="Untitled Form"]').last()
      .scrollIntoView()
      .click({ force: true })
      .type('{selectall}{backspace}Grab Docs Test Details{enter}');

    // 2. Fill the Description box
    cy.get('textarea[placeholder="Form description (optional)"]')
      .should('be.visible')
      .click({ force: true })
      .clear({ force: true })
      .type('This description was added after the signature field was placed.', { delay: 20 });

      cy.get('button[title="Save Changes"]').click({ force: true });
    
    // Go back to the main list
     cy.contains('Back to Forms').click({ force: true });

  });

  // COMPONENT 1: FORMS (GROUP 3)
  it('Creates, modifies, and publishes an RSVP form', () => {
    // 1. Navigate to the Forms page from the dashboard
    // Based on GrabDocs UI, it's usually a link or an icon
    cy.visit('https://app.grabdocs.com/forms'); 

    // 2. Start the Group 3 parameters
    cy.contains('RSVP Form').click();
    cy.wait(1000);


    cy.get('body').then(($body) => {
      // If the sidebar (aside) exists, click the X button to close it
      if ($body.find('aside').length > 0) {
        cy.get('aside').find('button').first().click({ force: true });
        cy.wait(500); // Wait for the slide-out animation to finish
      }
    });

    cy.get('input[placeholder="Untitled Form"]')
  .should('be.visible')
  .click({ force: true })
  .clear({ force: true })
  .type('Presentation RSVP');

    // 2. Now click the blue link
    // We use a small wait and force:true to ensure it hits
   cy.contains('Form title & description fonts')
      .click({ force: true });

    // 2. Instead of 'aside', we find the container that has the "Form fonts" title
    // then we look for the dropdowns inside that same area
    cy.contains('h3', 'Form fonts')
      .closest('div') // This finds the sidebar container without needing the 'aside' tag
      .parent()
      .within(() => {
          // Select Title Font
          cy.contains('Default (theme)').first().trigger('mousedown', { force: true });
          cy.contains('Monospace').click({ force: true });

          // Select Description Font
          cy.contains('Default (theme)').trigger('mousedown', { force: true });
          cy.contains('Serif').click({ force: true });

          

          // Close the sidebar (The X button)
          cy.get('button').first().click({ force: true });
      });



    cy.contains('Will you be attending?')
      .click({ force: true });

    // Now that the panel is open, find the 'Field Title' input
    // and replace the text
    cy.contains('label', 'Field Title')
      .parent()
      .find('input')
      .clear()
      .type('Will you come to the presentation?');

      cy.get('button[aria-label="Save field changes"]').click({ force: true });
      cy.get('button[aria-label="Close panel"]').click({ force: true });


cy.contains('button', 'Text').scrollIntoView().click();
 // 1. Find the "Field Title" input in the right-hand sidebar and type there
    cy.get('input[value="New Textbox Field"]')
      .clear()
      .type('Dietary Requirements');
      cy.get('button[aria-label="Save field changes"]').click({ force: true });
      cy.get('button[aria-label="Close panel"]').click({ force: true });
      
      cy.get('button[title="Save Form"]')
      .click({ force: true });

      cy.get('button[title="Publish Form"]')
      .click({ force: true });

      cy.contains('button', 'Copy Link')
      .click({ force: true });

      cy.get('button[title="Share Form"]')
      .click({ force: true });

      cy.contains('p', 'Enter multiple emails separated by commas or new lines')
      .parent()
      .find('textarea')
      .first()
      .clear({ force: true })
      .type('rkshelce@gmail.com', { delay: 50 });

      cy.contains('button', 'Send Email')
      .click({ force: true });
  });
  
          //COMPONENT 2: Calender 

     it('Tests Calendar view switching and event creation', () => {
    cy.visit('https://app.grabdocs.com/calendar');
    
    cy.contains('button', 'New Event')
      .click({ force: true });

     cy.contains('label', 'Event Title')
      .parent()
      .find('input')
      .type('Presentation Kickoff Hosted by Prof. Francis', { delay: 50 });

    // 2. Add a description (Optional)
    cy.get('textarea[placeholder*="Add details"]').type('Discussing the final RSVP list.');
    
      cy.get('input[type="time"]')
      .clear({ force: true })
      .type('17:00', { force: true });
      cy.get('label').contains('Time').click();

    cy.get('input[placeholder="Conference Room A"]')
      .click({ force: true })    // Click first to focus the field
      .clear({ force: true })    // Clear the placeholder/existing text
      .type('COSC 211', { delay: 100 }) // Type slower so the app keeps up
      .blur();
    
      cy.contains('button', 'Create Event')
      .click({ force: true });
   });
 });
