describe("GrabDocs - Forms Tests", () => {

  beforeEach(() => {
    cy.viewport(1067, 729);

    // LOGIN
    cy.visit("https://app.grabdocs.com/login");

    cy.get("#username").type("rkshelce@gmail.com");
    cy.get("#password").type("Polo1234");
    cy.get("form > button").click();

    cy.get("#otpCode").type("123777");
    cy.contains("Verify Code").click();

    cy.url().should("not.include", "/login");

    // GO TO FORMS PAGE
    cy.visit("https://app.grabdocs.com/forms");

    cy.contains("Create New Form", { timeout: 10000 }).should("be.visible");
  });

  it("creates and edits forms", () => {

    // -------- CREATE FORM --------
    cy.contains("Create New Form").click({ force: true });
    cy.contains("Event details", { timeout: 10000 }).should("exist");

    // Form Name
    cy.get('input[value*="Untitled Form"]')
      .first()
      .clear({ force: true })
      .type("Class Attendance", { delay: 50 });

    // Date
    cy.get('input[type="date"]')
      .first()
      .should("be.visible")
      .type("2026-04-23");

    // Time
    cy.get('input[type="time"]')
      .first()
      .type("17:00");

    // Location
    cy.get('input[placeholder="Address or venue"]')
      .clear({ force: true })
      .type("COSC - Room 207");

    // Add Paragraph Field
    cy.contains("Paragraph").scrollIntoView().click({ force: true });
    cy.contains("New Multiline Text Field", { timeout: 10000 }).should("exist");

    // Subtitle
    cy.get('input[value*="Untitled Form"]')
      .first()
      .clear({ force: true })
      .type("Attendance");

    // Description
    cy.get('textarea[placeholder="Form description (optional)"]')
      .type("This form is for recording attendance in class.");

    // Edit Field
    cy.get('input[value="New Multiline Text Field"]')
      .clear()
      .type("Name - ID");

    cy.get('button[aria-label="Save field changes"]').click({ force: true });
    cy.get('button[aria-label="Close panel"]').click({ force: true });

    cy.contains("Back to Forms").click({ force: true });

    // -------- EDIT EXISTING FORM --------
    cy.contains("RSVP Form").click({ force: true });
    cy.contains("Event details", { timeout: 10000 }).should("exist");

    // Section Title
    cy.get('input[value="Wedding RSVP"]')
      .first()
      .clear({ force: true })
      .type("Event Information/ RSVP");

    // Description
    cy.contains("Please respond by the date indicated").click({ force: true });

    cy.get("textarea")
      .should("be.visible")
      .clear({ force: true })
      .type("Please inform us that you will attend the presentation for COSC 369.");

    // Edit Field
    cy.contains("Number of guests").click({ force: true });

    cy.get('input[value="Number of guests"]')
      .clear({ force: true })
      .type("Dietary Restrictions");

    cy.get('input[value="1 guest"]').first().clear().type("Vegan");
    cy.get('input[value="2 guests"]').first().clear().type("Vegetarian");
    cy.get('input[value="3 guests"]').first().clear().type("Kosher");
    cy.get('input[value="4 guests"]').first().clear().type("Halal");

    cy.get('button[aria-label="Save field changes"]').click({ force: true });
    cy.get('button[aria-label="Close panel"]').click({ force: true });

    // Save + Publish + Share
    cy.get('button[title="Save Form"]').click({ force: true });
    cy.get('button[title="Publish Form"]').click({ force: true });

    cy.contains("Copy Link").click({ force: true });

    cy.get('button[title="Share Form"]').click({ force: true });

cy.contains('p', 'Enter multiple emails separated by commas or new lines')
  .parent()
  .find('textarea')
  .first()
  .clear({ force: true })
  .type('rkshelce@gmail.com', { delay: 50 });

cy.contains('button', 'Send Email')
  .click({ force: true });

  });

});

describe("GrabDocs - Calendar Tests", () => {

  beforeEach(() => {
    cy.viewport(1067, 729);

    // LOGIN
    cy.visit("https://app.grabdocs.com/login");

    cy.get("#username").type("rkshelce@gmail.com");
    cy.get("#password").type("Polo1234");
    cy.get("form > button").click();

    cy.get("#otpCode").type("123777");
    cy.contains("Verify Code").click();

    cy.url().should("not.include", "/login");

    // GO TO CALENDAR
    cy.visit("https://app.grabdocs.com/calendar");

    cy.contains("New Event", { timeout: 10000 }).should("be.visible");
  });

  it("creates a calendar event", () => {

    cy.contains("New Event").click({ force: true });

    cy.contains("Event Title")
      .parent()
      .find("input")
      .type("Presentation Kickoff Hosted by Prof. Francis");

    cy.get('textarea[placeholder*="Add details"]')
      .type("Discussing the final RSVP list.");

    cy.get('input[type="time"]')
      .first()
      .clear({ force: true })
      .type("17:00");

    cy.get('input[placeholder="Conference Room A"]')
      .clear({ force: true })
      .type("COSC 211");

    cy.contains("Create Event").click({ force: true });
  });

});
