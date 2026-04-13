const quizData = [
  {
    id: 1,
    question: "Which of the following statements is true for the Form Designer? a) To add a field to the form layout, drag the field from the Fields tab to the desired destination on the form. b) To create a new field on a form's table, drag the appropriate data type from the Field Types tab to the form and then configure the new field. c) To remove a field from the form layout, hover over the field to enable the Action buttons, and select the Delete (X) button. d) To add a section to the form layout, drag it from the Field Types tab to the desired destination on the form.",
    options: { A: "a, b, c, and d", B: "b, c, and d", C: "a, b, and d", D: "a, b, and c" },
    correct: ["D"],
    isMultiple: false
  },
  {
    id: 2,
    question: "Which of the following are configured in an Email Notification? a) Who will receive the notification. b) What content will be in the notification. c) When to send the notification. d) How to send the notification.",
    options: { A: "a, b and c", B: "a, b, and d", C: "b, c and d", D: "a, c and d" },
    correct: ["A"],
    isMultiple: false
  },
  {
    id: 3,
    question: "To see what scripts, reports, and other application artifacts will be in a published application:",
    options: {
      A: "Enter the name of the Application in the Global search field",
      B: "Open the list of Update Sets for the instance",
      C: "Examine the Application Files Related List in the application to be published",
      D: "Open the artifact records individually to verify the value in the Application field"
    },
    correct: ["C"],
    isMultiple: false
  },
  {
    id: 4,
    question: "Which one of the following is NOT a debugging strategy for client-side scripts?",
    options: {
      A: "g_form.addInfoMessage()",
      B: "Field Watcher",
      C: "jslog()",
      D: "gs.log()"
    },
    correct: ["D"],
    isMultiple: false
  },
  {
    id: 5,
    question: "Which Application Access configuration field(s) are NOT available if the Can read configuration field is NOT selected?",
    options: {
      A: "All access to this table via web services",
      B: "Can create, Can update, and Can delete",
      C: "Can read does not affect the availability of other Application Access fields",
      D: "Allow configuration"
    },
    correct: ["B"],
    isMultiple: false
  },
  {
    id: 6,
    question: "Which of the following is NOT a trigger type in Flow Designer?",
    options: { A: "Outbound Email", B: "Application", C: "Record", D: "Schedule" },
    correct: ["A"],
    isMultiple: false
  },
  {
    id: 7,
    question: "When creating new application files in a scoped application, cross scope access is turned on by default in which of the following?",
    options: { A: "REST messages", B: "Table", C: "Script Include", D: "Workflow" },
    correct: ["B"],
    isMultiple: false
  },
  {
    id: 8,
    question: "In an Email Notification, which one of the following is NOT true for the Weight field?",
    options: {
      A: "Only Notifications with the highest weight for the same record and recipients are sent",
      B: "A Weight value of zero means that no email should be sent",
      C: "The Weight value defaults to zero",
      D: "A Weight value of zero means the Notification is always sent when the Notification's When to send criteria is met"
    },
    correct: ["B"],
    isMultiple: false
  },
  {
    id: 9,
    question: "Which of the following objects does a Display Business Rule NOT have access to?",
    options: { A: "previous", B: "GlideSystem", C: "g_scratchpad", D: "current" },
    correct: ["A"],
    isMultiple: false
  },
  {
    id: 10,
    question: "Which of the following features are available to Global applications? (Choose two.)",
    options: { A: "Automated Test Framework", B: "Source Control", C: "Delegated Development", D: "Flow Designer" },
    correct: ["A", "D"],
    isMultiple: true
  },
  {
    id: 11,
    question: "Which one of the following is NOT a UI Action type?",
    options: { A: "List choice", B: "Form button", C: "List banner button", D: "Form choice" },
    correct: ["D"],
    isMultiple: false
  },
  {
    id: 12,
    question: "Which of the following is NOT supported by Flow Designer?",
    options: {
      A: "Call a subflow from a flow",
      B: "Test a flow with rollback",
      C: "Use Delegated Developer",
      D: "Run a flow from a MetricBase Trigger"
    },
    correct: ["B"],
    isMultiple: false
  },
  {
    id: 13,
    question: "Which of the following are true for reports in ServiceNow? (Choose three.)",
    options: {
      A: "Any user can see any report shared with them.",
      B: "Can be a graphical representation of data.",
      C: "All users can generate reports on any table.",
      D: "Can be run on demand by authorized users.",
      E: "Can be scheduled to be run and distributed by email."
    },
    correct: ["B", "D", "E"],
    isMultiple: true
  },
  {
    id: 14,
    question: "Modules must have a Link type. Which one of the following is a list of Link types?",
    options: {
      A: "List of Records, Separator, Catalog Type, Roles",
      B: "Assessment, List of Records, Separator, Timeline Page",
      C: "List of Records, Content Page, Order, URL (from arguments:)",
      D: "Assessment, List of Records, Content Page, Roles"
    },
    correct: ["B"],
    isMultiple: false
  },
  {
    id: 15,
    question: "Which one of the following is true for a table with the 'Allow configuration' Application Access option selected?",
    options: {
      A: "Only the in scope application's scripts can create Business Rules for the table",
      B: "Any user with the application's user role can modify the application's scripts",
      C: "Out of scope applications can create Business Rules for the table",
      D: "Out of scope applications can add new tables to the scoped application"
    },
    correct: ["C"],
    isMultiple: false
  },
  {
    id: 16,
    question: "When working in the Form Designer, configuring the label of a field in a child table changes the label on which table(s)?",
    options: { A: "Base table", B: "Child table", C: "Parent table", D: "All tables" },
    correct: ["B"],
    isMultiple: false
  },
  {
    id: 17,
    question: "Which one of the following is true?",
    options: {
      A: "A UI Policy's Actions execute before the UI Policy's Scripts",
      B: "The execution order for a UI Policy's Scripts and Actions is determined at runtime",
      C: "A UI Policy's Scripts execute before the UI Policy's Actions",
      D: "A UI Policy's Actions and Scripts execute at the same time"
    },
    correct: ["A"],
    isMultiple: false
  },
  {
    id: 18,
    question: "Here is the Business Rule script template: (function executeRule (current, previous /* null when async */) { }) (current, previous); This type of JavaScript function is known as:",
    options: { A: "Constructor", B: "Scoped", C: "Anonymous", D: "Self-invoking" },
    correct: ["D"],
    isMultiple: false
  },
  {
    id: 19,
    question: "Which method call returns true only if the currently logged in user has the catalog_admin role and in no other case?",
    options: {
      A: "g_user.hasRole('catalog_admin')",
      B: "g_user.hasRoleExactly('catalog_admin')",
      C: "g_user.hasRoleOnly('catalog_admin')",
      D: "g_user.hasRoleFromList('catalog_admin')"
    },
    correct: ["B"],
    isMultiple: false
  },
  {
    id: 20,
    question: "There is a basic strategy when creating a Utils Script Include. Identify the step that does not belong.",
    options: {
      A: "Identify the table",
      B: "Script the function(s)",
      C: "Create a class",
      D: "Create a prototype object from the new class"
    },
    correct: ["A"],
    isMultiple: false
  },
  {
    id: 21,
    question: "Which roles grant access to source control repository operations such as importing applications from source control, or linking an application to source control? (Choose two.)",
    options: { A: "source_control", B: "source_control_admin", C: "admin", D: "git_admin" },
    correct: ["A", "C"],
    isMultiple: true
  },
  {
    id: 22,
    question: "When configuring the content of an Email Notification, which syntax should be used to reference the properties of an event triggering the Notification?",
    options: {
      A: "${event.<property name>}",
      B: "${current.<property name>}",
      C: "${<property name>.getDisplayValue()}",
      D: "${gs.<property name>}"
    },
    correct: ["A"],
    isMultiple: false
  },
  {
    id: 23,
    question: "Which one of the following is true for a Script Include with a Protection Policy value of Protected?",
    options: {
      A: "Any user with the protected_edit role can see and edit the Script Include",
      B: "The Protection policy option can only be enabled by a user with the admin role",
      C: "The Protection Policy is applied only if the glide.app.apply_protection system property value is true",
      D: "The Protection Policy is applied only if the application is downloaded from the ServiceNow App Store"
    },
    correct: ["D"],
    isMultiple: false
  },
  {
    id: 24,
    question: "Which one of the following is true for GlideUser (g_user) methods?",
    options: {
      A: "Can be used in Client Scripts and UI Policies only",
      B: "Can be used in Business Rules only",
      C: "Can be used in Client Scripts, UI Policies, and UI Actions",
      D: "Can be used in Business Rules, and Scripts Includes"
    },
    correct: ["C"],
    isMultiple: false
  },
  {
    id: 25,
    question: "When configuring a module, what does the Override application menu roles configuration option do?",
    options: {
      A: "Users with the module role but without access to the application menu access the module",
      B: "Self-Service users can access the module even though they do not have roles",
      C: "Admin is given access to the module even if Access Controls would ordinarily prevent access",
      D: "Users with access to the application menu can see the module even if they don't have the module role"
    },
    correct: ["A"],
    isMultiple: false
  },
  {
    id: 26,
    question: "Which platform feature can be used to determine the relationships between fields in an Import Set table to fields in an existing ServiceNow table?",
    options: { A: "Business Service Management Map", B: "Data Sources", C: "Transform Map", D: "CI Relationship Builder" },
    correct: ["C"],
    isMultiple: false
  },
  {
    id: 27,
    question: "When configuring a REST Message, the Endpoint is:",
    options: {
      A: "The commands to the REST script to stop execution",
      B: "The URI of the data to be accessed, queried, or modified",
      C: "Information about the format of the returned data",
      D: "The response from the provider indicating there is no data to send back"
    },
    correct: ["B"],
    isMultiple: false
  },
  {
    id: 28,
    question: "When evaluating Access Controls, ServiceNow searches and evaluates:",
    options: {
      A: "Only for matches on the current table",
      B: "Only for matches on the current field",
      C: "From the most specific match to the most generic match",
      D: "From the most generic match to the most specific match"
    },
    correct: ["C"],
    isMultiple: false
  },
  {
    id: 29,
    question: "In a Business Rule, which one of the following returns true if the currently logged in user has the admin role?",
    options: {
      A: "g_form.hasRoleExactly('admin')",
      B: "gs.hasRole('admin')",
      C: "g_form.hasRole('admin')",
      D: "gs.hasRoleExactly('admin')"
    },
    correct: ["B"],
    isMultiple: false
  },
  {
    id: 30,
    question: "From the list below, identify one reason an application might NOT be a good fit with ServiceNow. The application:",
    options: {
      A: "Needs workflow to manage processes",
      B: "Requires as-is use of low-level programming libraries",
      C: "Requires reporting capabilities",
      D: "Uses forms extensively to interact with data"
    },
    correct: ["B"],
    isMultiple: false
  },
  {
    id: 31,
    question: "Identify the incorrect statement about Delegated Development in ServiceNow.",
    options: {
      A: "Administrators can grant non-admin users the ability to develop global applications.",
      B: "Administrators can specify which application file types the developer can access.",
      C: "Administrators can grant the developer access to script fields.",
      D: "Administrators can grant the developer access to security records."
    },
    correct: ["A"],
    isMultiple: false
  },
  {
    id: 32,
    question: "One of the uses of the ServiceNow REST API Explorer is:",
    options: {
      A: "Practice using REST to interact with public data providers",
      B: "Find resources on the web for learning about REST",
      C: "Convert SOAP Message functions to REST methods",
      D: "Create sample code for sending REST requests to ServiceNow"
    },
    correct: ["D"],
    isMultiple: false
  },
  {
    id: 33,
    question: "Which one of the following is true regarding Application Scope?",
    options: {
      A: "All applications are automatically part of the Global scope",
      B: "Applications downloaded from 3rd party ServiceNow application developers cannot have naming conflicts",
      C: "Any developer can edit any application",
      D: "Developers can choose the prefix for a scope's namespace"
    },
    correct: ["B"],
    isMultiple: false
  },
  {
    id: 34,
    question: "Which one of the following is the baseline behavior of a table in a privately-scoped application?",
    options: {
      A: "The table and its data are not accessible using web services",
      B: "Any Business Rule can read, write, delete, and update from the table",
      C: "Only artifacts in the table's application can read from the table",
      D: "All application scopes can read from the table"
    },
    correct: ["D"],
    isMultiple: false
  },
  {
    id: 35,
    question: "Which one of the following is NOT a purpose of application scoping?",
    options: {
      A: "Provide a relationship between application artifacts",
      B: "Provide a way of tracking the user who developed an application",
      C: "Provide a namespace (prefix and scope name) to prevent cross application name collisions",
      D: "Provide controls for how scripts from another scope can alter tables in a scoped application"
    },
    correct: ["B"],
    isMultiple: false
  },
  {
    id: 36,
    question: "It is best practice to define the business requirements and the process(es) an application will manage as part of the application development plan. What are some of the considerations to document as part of the business process?",
    options: {
      A: "Business problem, data input/output, users/stakeholders, and process steps",
      B: "Business problem, data input/output, project schedule, and process steps",
      C: "Business problem, data input/output, users/stakeholders, and database capacity",
      D: "Business problem, users/stakeholders, available licenses, and database capacity"
    },
    correct: ["A"],
    isMultiple: false
  },
  {
    id: 37,
    question: "Which of the following statements does NOT apply when extending an existing table?",
    options: {
      A: "The parent table's Access Controls are evaluated when determining access to the new table's records and fields",
      B: "The new table inherits the functionality built into the parent table",
      C: "The new table inherits all of the fields from the parent table",
      D: "You must script and configure all required behaviors"
    },
    correct: ["D"],
    isMultiple: false
  },
  {
    id: 38,
    question: "Which of the following CANNOT be debugged using the Field Watcher?",
    options: { A: "Business Rules", B: "Script Includes", C: "Client Scripts", D: "Access Controls" },
    correct: ["B"],
    isMultiple: false
  },
  {
    id: 39,
    question: "Which objects can be used in Inbound Action scripts?",
    options: { A: "current and previous", B: "current and email", C: "current and event", D: "current and producer" },
    correct: ["B"],
    isMultiple: false
  },
  {
    id: 40,
    question: "Which one of the following is part of the client-side scripting API?",
    options: {
      A: "workflow.scratchpad",
      B: "GlideUser object (g_user)",
      C: "current and previous objects",
      D: "GlideSystem object (gs)"
    },
    correct: ["B"],
    isMultiple: false
  },
  {
    id: 41,
    question: "Application developers configure ServiceNow using industry standard JavaScript to...",
    options: {
      A: "Enable the right-click to edit the context menus on applications in the navigator",
      B: "Extend and add functionality",
      C: "Customize the organization's company logo and banner text",
      D: "Configure the outgoing email display name"
    },
    correct: ["B"],
    isMultiple: false
  },
  {
    id: 42,
    question: "How many applications menus can an application have?",
    options: {
      A: "3, one for an application's user modules, one for an application's administrator modules, and one for the ServiceNow administrator's modules",
      B: "As many as the application design requires",
      C: "2, one for an application's user modules and one for an application's administrator modules",
      D: "1, which is used for all application modules"
    },
    correct: ["B"],
    isMultiple: false
  },
  {
    id: 43,
    question: "The source control operation used to store local changes on an instance for later application is called a(n)...",
    options: { A: "Branch", B: "Tag", C: "Stash", D: "Update set" },
    correct: ["C"],
    isMultiple: false
  },
  {
    id: 44,
    question: "What syntax is used in a Record Producer script to access values from Record Producer form fields?",
    options: { A: "producer.field_name", B: "producer.variable_name", C: "current.variable_name", D: "current.field_name" },
    correct: ["B"],
    isMultiple: false
  },
  {
    id: 45,
    question: "Which of the following methods prints a message on a blue background to the top of the current form by default?",
    options: {
      A: "g_form.addInfoMsg()",
      B: "g_form.addInfoMessage()",
      C: "g_form.showFieldMessage()",
      D: "g_form.showFieldMsg()"
    },
    correct: ["B"],
    isMultiple: false
  },
  {
    id: 46,
    question: "A scoped application containing Flow Designer content dedicated to a particular application is called a(n):",
    options: { A: "Spoke", B: "Bundle", C: "Action", D: "Flow" },
    correct: ["A"],
    isMultiple: false
  },
  {
    id: 47,
    question: "What is a Module?",
    options: {
      A: "The functionality within an application menu such as opening a page in the content frame or a separate tab or window",
      B: "A group of menus, or pages, providing related information and functionality to end-users",
      C: "A way of helping users quickly access information and services by filtering the items in the Application Navigator",
      D: "A web-based way of providing software to end-users"
    },
    correct: ["A"],
    isMultiple: false
  },
  {
    id: 48,
    question: "Which source control operation is available from BOTH Studio and the Git Repository?",
    options: { A: "Create Branch", B: "Apply Remote Changes", C: "Stash Local Changes", D: "Edit Repository Configurations" },
    correct: ["A"],
    isMultiple: false
  },
  {
    id: 49,
    question: "Which one of the following is NOT required to link a ServiceNow application to a Git repository?",
    options: { A: "Password", B: "URL", C: "User name", D: "Application name" },
    correct: ["D"],
    isMultiple: false
  },
  {
    id: 50,
    question: "Which Report Type(s) can be created by right-clicking on a column header in a table's list?",
    options: {
      A: "Bar Chart, Pie Chart, Histogram, and Line",
      B: "Bar Chart",
      C: "Bar Chart, Pie Chart, and Histogram",
      D: "Bar Chart and Pie Chart"
    },
    correct: ["D"],
    isMultiple: false
  },
  {
    id: 51,
    question: "Which one of the following is NOT a method used for logging messages in a server-side script for a privately-scoped application?",
    options: { A: "gs.log()", B: "gs.error()", C: "gs.warn()", D: "gs.debug()" },
    correct: ["A"],
    isMultiple: false
  },
  {
    id: 52,
    question: "If the Create module field is selected when creating a table, what is the new module's default behavior?",
    options: {
      A: "Open an empty form so new records can be created",
      B: "Open a link to a wiki article with instructions on how to customize the behavior of the new module",
      C: "Display an empty homepage for the application",
      D: "Display a list of all records from the table"
    },
    correct: ["D"],
    isMultiple: false
  },
  {
    id: 53,
    question: "How must Application Access be configured to prevent all other private application scopes from creating configuration records on an application's data tables?",
    options: {
      A: "You must create Access Controls to prevent all other application scopes from creating configuration records on an application's data tables rather than using Application Access",
      B: "Set the Accessible from field value to All application scopes and de-select the Can create option",
      C: "Set the Accessible from field value to This application scope only and de-select the Allow access to this table via web services option",
      D: "Set the Accessible from field value to This application scope only"
    },
    correct: ["D"],
    isMultiple: false
  },
  {
    id: 54,
    question: "What are some of the benefits of extending an existing table such as the Task table when creating a new application? Which of the following is NOT a benefit?",
    options: {
      A: "You can repurpose existing fields by simply changing the label.",
      B: "Use existing fields with no modifications.",
      C: "Existing logic from the parent table will be automatically applied to the new table.",
      D: "All of the parent table records are copied to the new table."
    },
    correct: ["D"],
    isMultiple: false
  },
  {
    id: 55,
    question: "When configuring an Access Control which has no condition or script, which one of the following statements is NOT true?",
    options: {
      A: "table.* will grant access to every field in a record",
      B: "table.None will grant access to every record on the table",
      C: "table.field will grant access to a specific field in a record",
      D: "table.id will grant access to a specific record on the table"
    },
    correct: ["D"],
    isMultiple: false
  },
  {
    id: 56,
    question: "Which of the following methods are useful in Access Control scripts?",
    options: {
      A: "g_user.hasRole() and current.isNewRecord()",
      B: "gs.hasRole() and current.isNewRecord()",
      C: "g_user.hasRole() and current.isNew()",
      D: "gs.hasRole() and current.isNew()"
    },
    correct: ["B"],
    isMultiple: false
  },
  {
    id: 57,
    question: "When a ServiceNow instance requests information from a web service, ServiceNow is the web service:",
    options: { A: "Publisher", B: "Specialist", C: "Provider", D: "Consumer" },
    correct: ["D"],
    isMultiple: false
  },
  {
    id: 58,
    question: "Which one of the following is the fastest way to create and configure a Record Producer?",
    options: {
      A: "Create a Catalog Category, open the category, and select the Add New Record Producer button",
      B: "Use the Record Producer module then add and configure all variables manually",
      C: "Open the table in the Table records and select the Add to Service Catalog Related Link",
      D: "Open the table's form, right-click on the form header, and select the Create Record Producer menu item"
    },
    correct: ["C"],
    isMultiple: false
  },
  {
    id: 59,
    question: "Which objects can you use in a Scheduled Script Execution (Scheduled Job) script?",
    options: {
      A: "GlideRecord and current",
      B: "GlideUser and GlideRecord",
      C: "GlideSystem and GlideRecord",
      D: "GlideSystem and current"
    },
    correct: ["C"],
    isMultiple: false
  },
  {
    id: 60,
    question: "Can inherited fields be deleted from a table?",
    options: {
      A: "Yes, select the red X in the left-most column in the table definition",
      B: "Yes, but only if they are text fields",
      C: "Yes, but only if there has never been any saved field data",
      D: "No, inherited fields cannot be deleted from a child table"
    },
    correct: ["D"],
    isMultiple: false
  },
  {
    id: 61,
    question: "What is the purpose of the Application Picker?",
    options: {
      A: "Select an application to run",
      B: "Select an application as a favorite in the Application Navigator",
      C: "Choose an application to edit and set the Application Scope",
      D: "Choose an application to download and install"
    },
    correct: ["C"],
    isMultiple: false
  },
  {
    id: 62,
    question: "What are Application Files in a ServiceNow application?",
    options: {
      A: "An XML export of an application's table records",
      B: "CSV files containing data imported into an application",
      C: "ServiceNow artifacts comprising an application",
      D: "XML exports of an application's Update Set"
    },
    correct: ["C"],
    isMultiple: false
  },
  {
    id: 63,
    question: "Which one of the following is NOT true for Modules?",
    options: {
      A: "Modules open content pages",
      B: "Access to Modules is controlled with roles",
      C: "Every Module must be part of an Application Menu",
      D: "Every Module must be associated with a table"
    },
    correct: ["D"],
    isMultiple: false
  },
  {
    id: 64,
    question: "A graphical view of relationships among tables is a:",
    options: { A: "Schema map", B: "Dependency view", C: "Graphical User Interface", D: "Map source report" },
    correct: ["A"],
    isMultiple: false
  },
  {
    id: 65,
    question: "Which one of the following is true for the Application Picker?",
    options: {
      A: "All custom application scopes and the Global scope appear in the Application Picker",
      B: "All applications in ServiceNow, including baseline applications like Incident, appear in the Application Picker",
      C: "Only custom applications appear in the Application Picker",
      D: "Only downloaded applications appear in the Application Picker"
    },
    correct: ["A"],
    isMultiple: false
  },
  {
    id: 66,
    question: "When creating an application through the Guided Application Creator, which of the following is a user experience option?",
    options: { A: "Portal", B: "Mobile", C: "Self-service", D: "Workspace" },
    correct: ["B"],
    isMultiple: false
  },
  {
    id: 67,
    question: "When writing a Client Script to provide feedback targeted at a specific field, which method should be used?",
    options: {
      A: "g_form.showInfoMessage()",
      B: "g_form.showFieldMsg()",
      C: "g_form.addInfoMessage()",
      D: "g_form.addFieldMsg()"
    },
    correct: ["B"],
    isMultiple: false
  },
  {
    id: 68,
    question: "Which actions can a Business Rule take without scripting?",
    options: {
      A: "Set field values and write to the system log",
      B: "Set field values and generate an event",
      C: "Set field values and add message",
      D: "Set field values and query the database"
    },
    correct: ["C"],
    isMultiple: false
  },
  {
    id: 69,
    question: "Which server-side object provides methods for working with dates when writing a script in a privately scoped application?",
    options: { A: "GlideDateTime", B: "GlideRecord", C: "GlideSystem", D: "current" },
    correct: ["A"],
    isMultiple: false
  },
  {
    id: 70,
    question: "Application developers can specify which ServiceNow page a user sees after submitting a new record using the Record Producer UI. How is the page specified?",
    options: {
      A: "Create an application property to store the URL",
      B: "Configure the page in the Module that opens the Record Producer UI",
      C: "Write an after Business Rule script for the Record Producer's table: window.redirect = \"<URL>\";",
      D: "Write a script in the Record Producer's Script field: producer.redirect = \"<URL>\";"
    },
    correct: ["D"],
    isMultiple: false
  },
  {
    id: 71,
    question: "Identify characteristic(s) of a Record Producer. (Choose three.)",
    options: {
      A: "All records created using this strategy are inserted into the Requested Item [sc_req_item] table.",
      B: "Each field prompts the user with a question rather than a field label.",
      C: "They must be scripted.",
      D: "You can script behaviors of fields in the user interface.",
      E: "Graphics can be included on the user interface."
    },
    correct: ["B", "D", "E"],
    isMultiple: true
  },
  {
    id: 72,
    question: "Which server-side API debug log method is available for scoped applications?",
    options: { A: "gs.log()", B: "gs.info()", C: "gs.debuglog()", D: "gs.print()" },
    correct: ["B"],
    isMultiple: false
  },
  {
    id: 73,
    question: "Which script types execute on the server? (Choose three.)",
    options: { A: "Business Rule", B: "Client Scripts", C: "UI Policies", D: "Script Actions", E: "Scheduled Jobs" },
    correct: ["A", "D", "E"],
    isMultiple: true
  },
  {
    id: 74,
    question: "What is the best UX format to use for lists and forms?",
    options: { A: "Forms", B: "Lists", C: "Standard", D: "Classic" },
    correct: ["C"],
    isMultiple: false
  },
  {
    id: 75,
    question: "When creating a table in a privately-scoped application, which four Access Controls are created for the table?",
    options: {
      A: "Insert, Delete, Query, Write",
      B: "Create, Delete, Read, Write",
      C: "Create, Delete, Read, Update",
      D: "Insert, Delete, Query, Update"
    },
    correct: ["B"],
    isMultiple: false
  },
  {
    id: 76,
    question: "Which one of the following is true for this script fragment? g_user.hasRole('x_my_app_user');",
    options: {
      A: "There is no g_user.hasRole() method",
      B: "The method returns false only if the currently logged in user has the x_my_app_user role",
      C: "The method returns true only if the currently logged in user has the x_my_app_user role",
      D: "The method returns true if the currently logged in user has the x_my_app_user role or the admin role"
    },
    correct: ["D"],
    isMultiple: false
  },
  {
    id: 77,
    question: "Which of the following steps can be used to import new data into ServiceNow from a spreadsheet?",
    options: {
      A: "Select Data Source, Schedule Transform",
      B: "Load Data, Create Transform Map, Run Transform",
      C: "Define Data Source, Select Transform Map, Run Transform",
      D: "Select Import Set, Select Transform Map, Run Transform"
    },
    correct: ["B"],
    isMultiple: false
  },
  {
    id: 78,
    question: "For Application Access there is a configuration option called Allow access to this table via web services. Which one of the following statements is true when this option is selected?",
    options: {
      A: "This option restricts the ability to delete records via web services but records can always be read",
      B: "Even when not selected, users with the correct permissions can use web services to access the table's records",
      C: "This option restricts access only to SOAP web services but does not apply to REST",
      D: "The user performing the query via web services must have the correct permissions to access the table's records"
    },
    correct: ["D"],
    isMultiple: false
  },
  {
    id: 79,
    question: "Which of the following statements must evaluate to true for a user to pass an Access Control? (Choose three.)",
    options: {
      A: "The user has one of the roles specified in the Required roles related list.",
      B: "Scripts configured in the Access Control must evaluate to true.",
      C: "Other matching Access Controls for the records evaluate to true.",
      D: "Conditions configured in the Access Control must evaluate to true.",
      E: "The user must be granted access through a business rule."
    },
    correct: ["A", "B", "D"],
    isMultiple: true
  },
  {
    id: 80,
    question: "What is a workflow context?",
    options: {
      A: "The table for which a workflow is defined plus any conditions such as 'Active is true'",
      B: "It is generated from a workflow version, executes activities, and follows transitions",
      C: "The business reason or process for which a workflow is designed",
      D: "It is a checked out workflow which is being edited"
    },
    correct: ["B"],
    isMultiple: false
  },
  {
    id: 81,
    question: "What are the steps to retrieve an Update Set?",
    options: {
      A: "Verify Update Set is Complete, Retrieve, Preview, Apply",
      B: "Verify Update Set is Complete, Test Connection, Apply",
      C: "Verify Update Set is Complete, Test Connection, Commit",
      D: "Verify Update Set is Complete, Retrieve, Preview, Commit"
    },
    correct: ["D"],
    isMultiple: false
  },
  {
    id: 82,
    question: "Which one of the following is NOT an example of when an application might use a Scheduled Script Execution (Scheduled Job)?",
    options: {
      A: "The application needs to send weekly email reminders to requestors for all records on a table",
      B: "The application needs to run a clean up script on the last day of every month",
      C: "The application needs to query the database every day to look for unassigned records",
      D: "The application needs to run a client-side script at the same time every day"
    },
    correct: ["D"],
    isMultiple: false
  },
  {
    id: 83,
    question: "Which one of the following objects CANNOT be used in a Script Action script?",
    options: { A: "previous", B: "GlideRecord", C: "event", D: "current" },
    correct: ["A"],
    isMultiple: false
  },
  {
    id: 84,
    question: "How does ServiceNow match inbound email to existing records?",
    options: { A: "Watermark", B: "Record link", C: "Subject line", D: "sys_id" },
    correct: ["A"],
    isMultiple: false
  },
  {
    id: 85,
    question: "When debugging Email Notifications, what must you check on a user record? (Choose three.)",
    options: {
      A: "Active must be true.",
      B: "The First name and Last name fields must have values.",
      C: "The value in the Notification field must be set to enabled.",
      D: "The user must not be locked out.",
      E: "The Email field must have a value."
    },
    correct: ["A", "D", "E"],
    isMultiple: true
  },
  {
    id: 86,
    question: "What are web services?",
    options: {
      A: "Methods used to create and maintain UI Pages",
      B: "Methods used to allow applications to connect to other software applications over a network",
      C: "Methods used to discover a wide variety of systems and applications",
      D: "They provide a customer-facing view of available service and product offerings provided by departments within the organization"
    },
    correct: ["B"],
    isMultiple: false
  },
  {
    id: 87,
    question: "Which of the following methods is NOT part of the ServiceNow REST API?",
    options: { A: "COPY", B: "GET", C: "DELETE", D: "POST" },
    correct: ["A"],
    isMultiple: false
  },
  {
    id: 88,
    question: "You are developing the MyApp application that has a table, Table A. When the MyApp application is installed on an instance, you want Table A's records to be installed as part of the application. Table A's records will be installed when:",
    options: {
      A: "Table A is active and extends the Task table",
      B: "Table A's records are added to the application record using the Create Application Files context menu item",
      C: "Table A has an automatic number counter for new records",
      D: "Table A is not included in the System Clone > Exclude Tables list"
    },
    correct: ["B"],
    isMultiple: false
  },
  {
    id: 89,
    question: "How can an application link to a repository behind a firewall?",
    options: {
      A: "This option is not supported.",
      B: "Link an application to source control through a MID Server.",
      C: "Link an application to source control through an access token.",
      D: "Link an application to source control with multi-factor authentication."
    },
    correct: ["B"],
    isMultiple: false
  },
  {
    id: 90,
    question: "What is the ServiceNow store?",
    options: {
      A: "Downloadable content ServiceNow script archive",
      B: "Alternate name for the ServiceNow Developer Share site",
      C: "The source for ServiceNow Community created developer content",
      D: "Marketplace for free and paid certified ServiceNow applications and integrations"
    },
    correct: ["D"],
    isMultiple: false
  },
  {
    id: 91,
    question: "Tables that extend a table do what?",
    options: {
      A: "Automatically update the application scope",
      B: "Do not inherit the parent's fields",
      C: "Sometimes inherit the parent's fields",
      D: "Inherit the parent's fields"
    },
    correct: ["D"],
    isMultiple: false
  },
  {
    id: 92,
    question: "When creating an application through the Guided Application Creator, which of the following is NOT an option for creating a table?",
    options: {
      A: "Create table from template",
      B: "Create table from scratch",
      C: "Extend a table",
      D: "Upload spreadsheet"
    },
    correct: ["A"],
    isMultiple: false
  },
  {
    id: 93,
    question: "Server-side scripts manage what?",
    options: { A: "Database and backend", B: "Playbook access", C: "User access", D: "Forms and Fields" },
    correct: ["A"],
    isMultiple: false
  },
  {
    id: 94,
    question: "What intuitive development interface guides users through the initial application development process?",
    options: { A: "Guided Tour Designer", B: "Guided Application Creator", C: "ServiceNow Studio", D: "Flow Designer" },
    correct: ["B"],
    isMultiple: false
  },
  {
    id: 95,
    question: "What are some benefits of developing private, scoped applications? (Choose two.)",
    options: {
      A: "To avoid using a code repository like GitHub or GitLab",
      B: "To reduce risk at code collisions",
      C: "To enable installation and uninstallation of an application",
      D: "To replicate ServiceNow functions a private scope"
    },
    correct: ["B", "C"],
    isMultiple: true
  },
  {
    id: 96,
    question: "What records are used to track cross-scope applications or scripts that request access to an application, application resource, or event?",
    options: {
      A: "Restricted caller access records",
      B: "Caller tracking records",
      C: "Access control level records",
      D: "Cross-scope access records"
    },
    correct: ["A"],
    isMultiple: false
  },
  {
    id: 97,
    question: "Which ATF Test step allows you to create a user with specified roles and groups for the test?",
    options: { A: "Create a group", B: "Impersonation", C: "Create a user", D: "Create a role" },
    correct: ["C"],
    isMultiple: false
  },
  {
    id: 98,
    question: "What plugin enables the Guided Application Creator?",
    options: {
      A: "com.glide.sn-guided-app-creator",
      B: "com.glide.service_creator",
      C: "com.glide.snc.apps_creator",
      D: "com.snc.apps_creator_template"
    },
    correct: ["A"],
    isMultiple: false
  },
  {
    id: 99,
    question: "Which of the following can be an external data source for a ServiceNow application?",
    options: {
      A: "Microsoft Excel File",
      B: "Data provided by a public web service using SOAP or REST",
      C: "CSV file",
      D: "All of the above"
    },
    correct: ["D"],
    isMultiple: false
  },
  {
    id: 100,
    question: "Which one of the following is true for the Application Picker and Application Scope?",
    options: {
      A: "Global is a reserved application which does not appear in the Application Picker",
      B: "Selecting an application from the Application Picker does not set the Application Scope",
      C: "Selecting an application from the Application Picker sets the Application Scope",
      D: "Selecting Global in the Application Picker sets the Application Scope to Incident"
    },
    correct: ["C"],
    isMultiple: false
  },
  {
    id: 101,
    question: "Which of the following is an available feature in Studio? (Choose two.)",
    options: { A: "Push to update set", B: "Merge branches", C: "Search code", D: "Push to external source control" },
    correct: ["C", "D"],
    isMultiple: true
  },
  {
    id: 102,
    question: "The Task table is an example of which of the following? (Choose two.)",
    options: { A: "Parent class", B: "Legacy class", C: "Child class", D: "Base class" },
    correct: ["A", "D"],
    isMultiple: true
  },
  {
    id: 103,
    question: "Which of the following is true about deleting fields from a table?",
    options: {
      A: "Table records are deleted when a field is deleted",
      B: "User-defined non-inherited fields can be deleted",
      C: "Any field on a table can be deleted",
      D: "Inherited fields can be deleted"
    },
    correct: ["B"],
    isMultiple: false
  },
  {
    id: 104,
    question: "Why would you build a custom app? (Choose two.)",
    options: {
      A: "To avoid using a code repository like GitHub or GitLab",
      B: "To replace ServiceNow base tables",
      C: "To fulfill a specific use case on internal processes",
      D: "To create a custom integration for a 3rd party system"
    },
    correct: ["C", "D"],
    isMultiple: true
  },
  {
    id: 105,
    question: "What are three ServiceNow table creation methods? (Choose three.)",
    options: {
      A: "Using legacy Workflows",
      B: "Upload and turn a spreadsheet into a custom table",
      C: "Using Flow Designer",
      D: "Use the Now Experience Table Creator",
      E: "Extend a table",
      F: "Create a custom table"
    },
    correct: ["B", "E", "F"],
    isMultiple: true
  },
  {
    id: 106,
    question: "When selecting a data type for a field that will be displayed on a form, which of the following statements is NOT correct?",
    options: {
      A: "Use the String data type for a free-form text field",
      B: "Use the Phone Number data type to automate phone number data validation",
      C: "Use the Choice data type to limit options in a field",
      D: "Use the Date data type to enter the date and time of day"
    },
    correct: ["D"],
    isMultiple: false
  },
  {
    id: 107,
    question: "Which one of the following is NOT part of the Form Designer?",
    options: { A: "Page header", B: "Schema map", C: "Field navigator", D: "Form layout" },
    correct: ["B"],
    isMultiple: false
  },
  {
    id: 108,
    question: "Which class is NOT part of the Client side scoped APIs?",
    options: { A: "GlideDialogWindow", B: "GlideAjax", C: "GlideRecord", D: "GlideForm" },
    correct: ["C"],
    isMultiple: false
  },
  {
    id: 109,
    question: "When designing and creating a form what do you create to organize fields on a form?",
    options: { A: "Buttons", B: "Tabs", C: "Sections", D: "Related lists" },
    correct: ["C"],
    isMultiple: false
  },
  {
    id: 110,
    question: "Which one of the following is a good practice for adding instructions to a form?",
    options: { A: "Related links to wiki pages", B: "A Context Menu UI Action", C: "Annotations", D: "A populated read-only field" },
    correct: ["C"],
    isMultiple: false
  },
  {
    id: 111,
    question: "Which of the following GlideRecord methods run a query against a database table? (Choose three.)",
    options: { A: "_get()", B: "runQuery()", C: "query()", D: "_query()", E: "get()" },
    correct: ["C", "D", "E"],
    isMultiple: true
  },
  {
    id: 112,
    question: "What is the GlideForm Client-side scripting object?",
    options: { A: "sn.form", B: "g_form", C: "gs.form", D: "gs_form" },
    correct: ["B"],
    isMultiple: false
  },
  {
    id: 113,
    question: "In a Business Rule, which one of the following returns the sys_id of the currently logged in user?",
    options: { A: "g_form.getUserID()", B: "gs.getUserSysID()", C: "gs.getUserID()", D: "g_form.getUserSysID()" },
    correct: ["C"],
    isMultiple: false
  },
  {
    id: 114,
    question: "Access Control debug information identifies whether each element of an Access Control granted or denied access. The elements appear in the debug information in the order of evaluation. In which order are the elements of an Access Control evaluated?",
    options: { A: "Conditions, Roles, Script", B: "Conditions, Script, Roles", C: "Roles, Conditions, Script", D: "Script, Conditions, Roles" },
    correct: ["C"],
    isMultiple: false
  },
  {
    id: 115,
    question: "Assume a table called 'table' exists and contains 3 fields: field1, field2, field3. The Access Control list shows: table.None read Access Control for users with the admin and itil roles; table.* read Access Control for users with the admin role; table.field3 read Access Control for users with the itil role. Which field or fields can a user with the itil role read?",
    options: { A: "All fields except field3", B: "field1, field2, and field3", C: "field1 and field3", D: "field3 only" },
    correct: ["D"],
    isMultiple: false
  },
  {
    id: 116,
    question: "Assume a table called 'table' exists and contains 3 fields: field1, field2, field3. The Access Control list shows: table.None read Access Control for users with the admin and itil roles; table.field3 read Access Control for users with the admin role. Which field or fields can a user with the itil role read?",
    options: { A: "field3 only", B: "field1 and field3", C: "All fields", D: "All fields except field3" },
    correct: ["D"],
    isMultiple: false
  },
  {
    id: 117,
    question: "Which of the following is NOT a caller access field option?",
    options: { A: "Caller Tracking", B: "Caller Restriction", C: "None", D: "Caller Permission" },
    correct: ["D"],
    isMultiple: false
  },
  {
    id: 118,
    question: "Which method is used to retrieve Application Property values in a script?",
    options: { A: "gs.getProperty()", B: "g_form.getAppProperty()", C: "g_form.getProperty()", D: "gs.getAppProperty()" },
    correct: ["A"],
    isMultiple: false
  },
  {
    id: 119,
    question: "What Module Link type is used to access an Application Properties page?",
    options: { A: "Single Record", B: "HTML (from Arguments)", C: "URL (from Arguments)", D: "Script (from Arguments)" },
    correct: ["C"],
    isMultiple: false
  },
  {
    id: 120,
    question: "Identify the way(s) an application can respond to an Event generated by the gs.eventQueue() method. a. Script Action  b. Scheduled Script Execution (Scheduled Job)  c. UI Policy  d. Email Notification",
    options: { A: "b and c", B: "c", C: "a and d", D: "a and c" },
    correct: ["C"],
    isMultiple: false
  },
  {
    id: 121,
    question: "When troubleshooting and debugging notifications, where do you navigate to see if an email was sent in response to an event?",
    options: {
      A: "System Logs > Events",
      B: "System Logs > Emails",
      C: "System Logs > Push Notifications",
      D: "System Logs > ICE Logs"
    },
    correct: ["B"],
    isMultiple: false
  },
  {
    id: 122,
    question: "What are the benefits of storing the majority of an Application's server-side script logic in a Script Include? a. This makes execution faster. b. Only run when called from a script. c. The script logic can be hidden when the Application is installed from the ServiceNow Store. d. For some changes to application logic there is only one place to make edits.",
    options: { A: "a, b, and d", B: "a, b, c, and d", C: "b, c, and d", D: "a, b, and c" },
    correct: ["C"],
    isMultiple: false
  },
  {
    id: 123,
    question: "Which of the following is NOT a Flow Designer feature?",
    options: {
      A: "Run a flow from a Catalog item",
      B: "Call a flow from another flow or subflow",
      C: "Add stages to a flow",
      D: "Test a flow using the 'Run as' feature"
    },
    correct: ["B"],
    isMultiple: false
  },
  {
    id: 124,
    question: "What is the purpose of the coalesce field when importing data?",
    options: {
      A: "If a match is not found, the existing record is updated",
      B: "To determine if a record matches an existing record or is a new record",
      C: "To identify and merge duplicate records",
      D: "When a match is found, a new record is inserted"
    },
    correct: ["B"],
    isMultiple: false
  },
  {
    id: 125,
    question: "If you create a SOAP Message what syntax indicates a variable to pass when the function is called?",
    options: {
      A: "current.variable_name",
      B: "${variable_name}",
      C: "< variable_name >.do?WSDL",
      D: "< variable_name >"
    },
    correct: ["B"],
    isMultiple: false
  },
  {
    id: 126,
    question: "Which of the following is NOT a way to install an application on a ServiceNow instance?",
    options: {
      A: "Install an application from the Application Repository",
      B: "Select the Copy button on the application record",
      C: "Download and install an application from the ServiceNow Share web site",
      D: "Download and install a third-party application from the ServiceNow Store"
    },
    correct: ["B"],
    isMultiple: false
  },
  {
    id: 127,
    question: "Using Custom UI test step in Automated Test Framework, which of the following is NOT a testable page component?",
    options: { A: "Buttons", B: "UI controls", C: "UI pages", D: "Form field values" },
    correct: ["D"],
    isMultiple: false
  },
  {
    id: 128,
    question: "Flow Designer supports variable data types to store record data and complex data. Which of the following are supported variable data types? (Choose three.)",
    options: {
      A: "Choice data type",
      B: "Array.Reference data type",
      C: "Integer data type",
      D: "Freedom data type",
      E: "Array.Boolean data type",
      F: "Label data type"
    },
    correct: ["A", "C", "E"],
    isMultiple: true
  },
  {
    id: 129,
    question: "Which of the following statements is true about Guided Application Creator?",
    options: {
      A: "The global scope option is turned on by default",
      B: "Default access controls are automatically created",
      C: "The welcome screen appears every time a new application is created",
      D: "A scoped application user role is automatically created"
    },
    correct: ["B"],
    isMultiple: false
  },
  {
    id: 130,
    question: "What are the ways to designate data tables when using Guided Application Creator (GAC)? (Choose three.)",
    options: {
      A: "Upload an existing PDF",
      B: "Create a new table on the platform",
      C: "Use a freeform database",
      D: "Upload an existing spreadsheet",
      E: "Use an existing table on the platform",
      F: "Upload an existing word processing document"
    },
    correct: ["B", "D", "E"],
    isMultiple: true
  },
  {
    id: 131,
    question: "What is the Event Registry?",
    options: {
      A: "A Workflow which is launched every time an Event is generated; used to debug Events",
      B: "The Event Log which lists all Events that have been generated",
      C: "The method used in server side scripts to generate Events and pass parameters",
      D: "A table containing a record for every Event known to the ServiceNow system which allows ServiceNow to react when Events are generated"
    },
    correct: ["D"],
    isMultiple: false
  },
  {
    id: 132,
    question: "Is it possible to change an application's scope?",
    options: {
      A: "No, it's not possible",
      B: "Yes, it's possible",
      C: "Yes, but only from global scope to private scope",
      D: "Yes, but only from private scope to global scope"
    },
    correct: ["A"],
    isMultiple: false
  },
  {
    id: 133,
    question: "Which of the following is true about g_scratchpad? (Choose two.)",
    options: {
      A: "Used to push information from the server to the client",
      B: "Does not exist on the mobile platform",
      C: "Has constructors and methods",
      D: "Has default properties passed by client-side scripts"
    },
    correct: ["A", "B"],
    isMultiple: true
  },
  {
    id: 134,
    question: "When debugging Email Notifications, what must you check on a user record? (Choose two.)",
    options: {
      A: "Active must be true.",
      B: "The Email field must have a valid value.",
      C: "The user must not be locked out.",
      D: "The First name and Last name fields must have values.",
      E: "Delegation must be enabled."
    },
    correct: ["A", "B"],
    isMultiple: true
  },
  {
    id: 135,
    question: "What is required to link a ServiceNow application to a Git repository? (Choose three.)",
    options: {
      A: "URI",
      B: "ACL",
      C: "Application name",
      D: "Password",
      E: "User name",
      F: "URL"
    },
    correct: ["D", "E", "F"],
    isMultiple: true
  },
  {
    id: 136,
    question: "What data types of Flow Designer variables are supported to store record data and complex data? (Choose three.)",
    options: {
      A: "Label data type",
      B: "Integer",
      C: "Array.Reference",
      D: "Choice",
      E: "String"
    },
    correct: ["B", "C", "E"],
    isMultiple: true
  }
];
