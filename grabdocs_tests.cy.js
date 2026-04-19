describe("GrabDocs Testing", () => {
  it("login and go to forms page", () => {
    cy.viewport(1067, 729);

    // ---------------- LOGIN ----------------
    cy.visit("https://app.grabdocs.com/login");

    cy.get("#username").type("rkshelce@gmail.com");
    cy.get("#password").type("Polo1234");

    cy.get("form > button").click();

    cy.get("#otpCode").type("123777");
    cy.contains("Verify Code").click();

    cy.url().should("not.include", "/login");

    // ---------------- FORMS PAGE - Creating Personalized Form----------------
    cy.visit("https://app.grabdocs.com/forms");

    cy.contains("Create New Form").click({ force: true });
    cy.contains("Event details", { timeout: 10000 }).should("exist");

    // Form Name
     cy.get('input[value*="Untitled Form"]')
      .first()
      .click()
      .clear({ force: true })
      .type("Class Attendance", { delay: 50 });

    // Date
    cy.get('input[type="date"]')
      .should('be.visible')
      .clear()
      .type('2026-04-23', { delay: 100 });

    // Time
    cy.get('input[type="time"]').type('17:00', { delay: 100 });

    // Location 
    // Removed the invalid delay option from .get()
    cy.get('input[placeholder="Address or venue"]')
      .clear({ force: true })
      .type('COSC - Room 207', { delay: 50 });

    //Adding Fields

      cy.get('button').contains('Paragraph').scrollIntoView().click({ force: true });
      cy.contains("New Multiline Text Field", { timeout: 10000 }).should("exist");

      //Subtitle 
      cy.get('input[value*="Untitled Form"]')
      .first()
      .click()
      .clear({ force: true })
      .type("Attendance", { delay: 50 });

      // Description
      cy.get('textarea[placeholder="Form description (optional)"]').type("This form is for recording attendance in class.", { delay: 50 });


      cy.contains("Edit Field", { timeout: 10000 }).should("exist");
      cy.get('input[value="New Multiline Text Field"]')
      .clear()
      .type("Name - ID", { delay: 50 });

      cy.get('button[aria-label="Save field changes"]').click({ force: true });
      cy.get('button[aria-label="Close panel"]').click({ force: true });

      cy.contains('Back to Forms').click({ force: true });

    //  ---------------- FORMS PAGE  - Editing Prexisting Form ----------------

      cy.contains("RSVP Form").click({ force: true });
      cy.contains("Event details", { timeout: 10000 }).should("exist");


      //Section Title
      cy.get('input[value="Wedding RSVP"]')
      .first()
      .click()
      .clear({ force: true })
      .type("Event Information/ RSVP", { delay: 50 });

      // Event Description
 cy.contains("Please respond by the date indicated").click({ force: true });

// 2. Now that it's active, find the textarea and type
// We use a simpler selector because once it's active, it's usually the only visible textarea
cy.get('textarea', { timeout: 10000 })
  .should('be.visible')
  .clear({ force: true })
  .type("Please inform us that you will attend the presentation for COSC 369.", { delay: 20 });

  //Editing a field

    // 1. Click the field in the main canvas to open the Edit sidebar
    cy.contains("Number of guests").click({ force: true });

    // 2. Change the Field Title in the sidebar
    // Target the input specifically within the sidebar/panel
    cy.get('input[value="Number of guests"]')
      .clear({ force: true })
      .type("Dietary Restrictions", { delay: 50 });

    // 3. Edit the Options
    // Since "1 guest", "2 guests", etc., are existing values in the inputs
    cy.get('input[value="1 guest"]')
      .first()
      .clear({ force: true })
      .type("Vegan", { delay: 50 });

    cy.get('input[value="2 guests"]')
      .first()
      .clear({ force: true })
      .type("Vegetarian", { delay: 50 });

      cy.get('input[value="3 guests"]')
      .first()
      .clear({ force: true })
      .type("Kosher", { delay: 50 });

      cy.get('input[value="4 guests"]')
      .first()
      .clear({ force: true })
      .type("Halal", { delay: 50 });

    // 4. Save and Finish
    cy.get('button[aria-label="Save field changes"]').click({ force: true });
    cy.get('button[aria-label="Close panel"]').click({ force: true });
  

    // 5. Save, Publish, and Share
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
        
  
  //  ---------------- CALENDAR PAGE - Creating Event ----------------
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
