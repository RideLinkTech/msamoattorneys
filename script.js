
document.addEventListener("DOMContentLoaded", () => {
  // Footer year
  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // Mobile navigation
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");

      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
      );
    });

    mainNav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
      });
    });
  }

  // Practice area explanations
  const practiceAreas = {
    raf: {
      number: "01",
      title: "Road Accident Fund & Personal Injury",
      description:
        "This area of law generally concerns claims for compensation where a person has suffered injury, loss or harm because of an accident or another party's alleged negligence. In South Africa, Road Accident Fund matters may involve claims arising from motor vehicle accidents, subject to the applicable legal requirements.",
      examples: [
        "Claims relating to injuries sustained in motor vehicle accidents.",
        "Compensation claims for certain medical expenses and loss of income.",
        "Claims involving serious or lasting physical injuries.",
        "Personal injury matters involving alleged negligence."
      ],
      enquiry: "Road Accident Fund & Personal Injury"
    },

    litigation: {
      number: "02",
      title: "Civil & Criminal Litigation",
      description:
        "Litigation refers to the process of resolving legal disputes through the courts. Civil litigation generally involves disputes between individuals, businesses or other parties, while criminal proceedings concern allegations that a person has committed an offence.",
      examples: [
        "Civil claims and contractual disputes.",
        "Disputes involving damages, debts or other legal remedies.",
        "Court applications and related legal proceedings.",
        "Criminal defence and representation in criminal proceedings."
      ],
      enquiry: "Civil & Criminal Litigation"
    },

    family: {
      number: "03",
      title: "Family Law",
      description:
        "Family law deals with legal issues arising from family relationships. These matters can be emotionally difficult and may involve decisions about marriage, children, financial responsibilities and the protection of family members.",
      examples: [
        "Divorce and related legal proceedings.",
        "Child care, contact and parental responsibilities.",
        "Child and spousal maintenance matters.",
        "Domestic violence protection order proceedings."
      ],
      enquiry: "Family Law"
    },

    labour: {
      number: "04",
      title: "Labour Law",
      description:
        "Labour law concerns the legal relationship between employers and employees. It includes workplace rights, employment obligations and procedures for resolving disputes. South African labour disputes may involve internal workplace processes, the CCMA or the Labour Court, depending on the matter.",
      examples: [
        "Unfair dismissal disputes.",
        "Unfair labour practice matters.",
        "Workplace disciplinary and employment disputes.",
        "Employment contract and workplace-related issues."
      ],
      enquiry: "Labour Law"
    },

    estates: {
      number: "05",
      title: "Estates, Property & Evictions",
      description:
        "This broad area may involve legal matters relating to deceased estates, property ownership and occupation of property. Estate administration concerns the handling of a deceased person's assets and liabilities, while eviction matters require compliance with applicable legal procedures and protections.",
      examples: [
        "Administration of deceased estates.",
        "Property-related disputes and legal documentation.",
        "Conveyancing and property transfer matters.",
        "Eviction proceedings and disputes concerning occupation of property."
      ],
      enquiry: "Estates, Property & Evictions"
    },

    medical: {
      number: "06",
      title: "Medical Negligence & Immigration",
      description:
        "Medical negligence matters may arise where healthcare services allegedly fall below the required standard of care and cause harm. Immigration law concerns legal requirements for entering, remaining in or obtaining permission to work or reside in South Africa.",
      examples: [
        "Potential claims involving alleged medical negligence.",
        "Matters concerning injuries allegedly caused by inadequate medical care.",
        "Immigration permits and visa-related enquiries.",
        "Immigration applications, appeals and related administrative matters."
      ],
      enquiry: "Medical Negligence & Immigration"
    }
  };

  const practiceCards = document.querySelectorAll(".practice-card");
  const detailsPanel = document.getElementById("practiceDetails");
  const detailNumber = document.getElementById("detailNumber");
  const detailTitle = document.getElementById("detailTitle");
  const detailDescription = document.getElementById("detailDescription");
  const detailExamples = document.getElementById("detailExamples");
  const detailEnquiry = document.getElementById("detailEnquiry");
  const closeDetails = document.getElementById("closeDetails");

  function closePracticeDetails() {
    detailsPanel.hidden = true;

    practiceCards.forEach(card => {
      card.classList.remove("active");
      card.setAttribute("aria-expanded", "false");
    });
  }

  practiceCards.forEach(card => {
    card.addEventListener("click", () => {
      const areaKey = card.dataset.area;
      const area = practiceAreas[areaKey];

      if (!area) return;

      // Clicking the currently open card closes it.
      if (
        card.classList.contains("active") &&
        !detailsPanel.hidden
      ) {
        closePracticeDetails();
        return;
      }

      practiceCards.forEach(item => {
        item.classList.remove("active");
        item.setAttribute("aria-expanded", "false");
      });

      card.classList.add("active");
      card.setAttribute("aria-expanded", "true");

      detailNumber.textContent = `PRACTICE AREA ${area.number}`;
      detailTitle.textContent = area.title;
      detailDescription.textContent = area.description;
      detailExamples.replaceChildren();

      area.examples.forEach(example => {
        const listItem = document.createElement("li");
        listItem.textContent = example;
        detailExamples.appendChild(listItem);
      });

      detailEnquiry.dataset.practice = area.enquiry;
      detailsPanel.hidden = false;

      detailsPanel.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
      });
    });
  });

  if (closeDetails) {
    closeDetails.addEventListener("click", closePracticeDetails);
  }

  // Preselect the practice area when the visitor clicks its enquiry link.
  if (detailEnquiry) {
    detailEnquiry.addEventListener("click", () => {
      const practiceSelect = document.getElementById("practiceArea");

      if (practiceSelect) {
        practiceSelect.value = detailEnquiry.dataset.practice || "";
      }
    });
  }

  // Enquiry form: prepares an email using the visitor's email application.
  const enquiryForm = document.getElementById("enquiryForm");
  const formStatus = document.getElementById("formStatus");

  if (enquiryForm) {
    enquiryForm.addEventListener("submit", event => {
      event.preventDefault();

      if (!enquiryForm.reportValidity()) {
        return;
      }

      const formData = new FormData(enquiryForm);

      const name = formData.get("name").trim();
      const email = formData.get("email").trim();
      const phone = formData.get("phone").trim() || "Not provided";
      const practiceArea = formData.get("practiceArea");
      const message = formData.get("message").trim();

      const subject = `Website Enquiry: ${practiceArea}`;

      const body = [
        "Dear Msamo Attorneys,",
        "",
        "I would like to make an enquiry.",
        "",
        `Name: ${name}`,
        `Email: ${email}`,
        `Contact number: ${phone}`,
        `Area of enquiry: ${practiceArea}`,
        "",
        "Message:",
        message,
        "",
        "Kind regards,",
        name
      ].join("\n");

      const mailtoLink =
        "mailto:mjim@msamoattorneys.co.za" +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

      formStatus.textContent =
        "Opening your email application with your enquiry details...";

      window.location.href = mailtoLink;
    });
  }
});
