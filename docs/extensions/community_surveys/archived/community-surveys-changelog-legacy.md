---
title: Community Surveys changelog before 5.0.0
sidebar_label: Archived changelog
description: Original Community Surveys release notes for versions 1.x through 4.x, from the first release to 4.7.4.
toc_max_heading_level: 2
---

These historical notes preserve the original version labels, dates and change markers. For releases from 5.0.0 onward, see the [current changelog](../community-surveys-changelog.md).

## Version 4.x

### v4.7.4 (28-Jun-2018)

- `+` Allow exporting unique survey URLs list to a CSV file from invite page
- `+` Show publish down the date on backend surveys listing page
- `*` The bar chart on pdf export file is wrapped when the percentage is too low.
- `*` Cannot view survey when no permissions are configured.
- `*` Consolidated report shows empty even through responses available

### v4.7.3 (06-Jun-2018)

- `*` Consolidated report PDF download shows no content after update

### v4.7.2 (30-May-2018)

- `+` GDPR Compliance: Allow users to download all responses in a HTML file

### v4.7.1 (10-May-2018)

- `*` Advanced filter in responses listing page is not working
- `*` After update, the tag `{SURVEY_TITLE}` doesn't work in emails to Admins and Users.

### v4.7.0 (05-May-2018)

- `+` Allow custom placeholder text in Custom Answer text box
- `+` Added option Show Survey Title in survey edit page
- `^` Moved hardcoded value for cancel rating text to language file
- `^` Improved version of advanced filter on consolidated report page
- `*` Removed duplicate show tags configuration option
- `*` Answers for NPS question type are not included in the csv report
- `*` Changing filter values on responses listing page do not submit form

### v4.6.6 (01-Apr-2018)

- `+` New config option to show/hide current page title on response page
- `+` Add "mandatory" css class for mandatory questions block
- `*` Response status filter not working on responses list with pending responses
- `*` Charts are not aligned properly in grid chart report page
- `*` Conditionally hidden questions causing page to jump to top

### v4.6.4 (09-Feb-2018)

- `^` MySQL 5.7 compatibility changes
- `^` Delete PDF report after deleting a response
- `*` Last response in CSV report is always missing
- `*` Deleting a response do not change the response hits of survey

### v4.6.3 (16-Jan-2018)

- `+` Accessibility compatibility changes according to WCAG 2.0 standards
- `+` Allow custom answers in consolidated report pdf export file
- `+` Include responses from special question types in consolidated report pdf download

### v4.6.2 (14-Jan-2018)

- `*` CSV file download is broken after updating to last release

### v4.6.1 (09-Jan-2018)

- `^` Updated default character set of tables to utf8mb4_unicode_ci
- `*` Custom header message is not hidden after completing response
- `*` Download CSV does not respect filters applied to the responses list

### v4.6.0 (27-Dec-2017)

- `+` New question type: Checkbox Grid
- `+` Added filter to show selected number of custom answers in consolidated report
- `+` Support for adding `{SURVEY_TITLE}` placeholder in invite email subject
- `^` Enable sorting of rank question answers on mobile devices
- `^` Removed unused code
- `^` Consolidated report elements are organized for better printing results
- `*` New response created on first page load when show intro is disabled
- `*` Combo box options are hidden when the question is shown with conditional rule
- `*` User rating is not shown on the results page after taking survey
- `*` User with manage access cannot see reports link unless edit permission is given
- `*` onResponseAfterSaveQuestions event is not working
- `*` Conditional rules validation do not work on chained rules
- `*` Cannot edit survey from frontend again once opened it
- `*` Survey response stuck when taking survey from Survey Form module
- `*` Content plugin do not render survey response

### v4.5.5 (06-Oct-2017)

- `+` Added Alta User Points support
- `^` Remove views directories from old versions
- `^` Arrange the answers according to slider position
- `*` Sliders question do not display tooltips in case of numeric answers

### v4.5.4 (11-Sep-2017)

- `+` Ranking: New question type to allow users to rank set of answers
- `+` Net Promoter Score: New question type to evaluate NPS
- `+` Slider: New question type to allow users to select options using slider
- `+` Signature: New question type to allow users to draw their signature
- `*` Pie chart in consolidated report shows wrong values

### v4.5.2/3 (05-Sep-2017)

- `*` Responses are not showing in reports page

### v4.5.0/1 (02-Sep-2017)

- `+` Add response completion date in CSV download
- `+` New event trigger onResponseBeforeSave($context, $questions, $answers)
- `+` New event trigger onResponseAfterSave($context, $questions, $answers)
- `+` Added altauserpoints plugin file in the package
- `+` Add custom answer for each rating line in Multi rating question
- `+` Redirect guest users to login page when they access survey without permission
- `+` Show last answered page when the user returns to the same survey later
- `+` Add invite link in My Surveys page
- `+` New preview questions button on survey questions form
- `+` New email type: Send thank you email to users after responding to survey
- `^` Do not show responses which are not started yet
- `^` Updated copyright year
- `*` Conditional rules do not work on multi rating questions
- `*` Default error message is shown when the form is first time validated
- `*` Responses are not saved when using page class suffix
- `*` Community Surveys module shows error when published on non-survey page
- `*` PHP notice message on multi rating type questions (in strict mode)
- `*` HTML tags are removed while importing the survey from XML file.
- `*` Users with manage access cannot view reports of other users surveys
- `*` View Reports link from email notification shows 403 error

### v4.4.0 (03-Jun-2017)

- `+` Allow placeholders to show the response of previous page questions in the current question title.
- `+` Allow reordering pages in edit questions page
- `*` Screen blocks after showing message during response
- `*` CSV report throws errors
- `*` Validation messages do not hide on some templates
- `*` My Surveys page shows duplicate rows.
- `*` PDF response download shows error when there is an image question present
- `*` Conditional rules are not imported while importing survey from XML
- `*` Copy survey function do not copy conditional rules to new survey
- `*` Copy question function do not copy conditional rules to new question

### v4.3.5 (10-Mar-2017)

- `*` Response form name conflicts with few chat apps
- `*` Title in responses list page should show response details

### v4.3.4 (25-Feb-2017)

- `+` New option to customize chart colors in consolidated reports
- `+` Added support wrapper for Lotus android app

### v4.3.3 (07-Feb-2017)

- `*` Questions cannot be reordered after saving
- `*` Multiple surveys cannot be shown on same article using content plugin
- `*` Error occurred while showing surveys listing

### v4.3.2 (11-Jan-2017)

- `*` Mandatory option is not working

### v4.3.1 (09-Jan-2017)

- `*` Cannot change image for the image type questions

### v4.3.0 (25-Dec-2016)

- `+` Show name as first and last name in Name type field
- `+` Added response state column in csv report
- `+` Added response key to the view report link sent through email to allow report accessible to other admin users
- `+` New advanced filter in responses listing report to filter responses based on user answers
- `+` Added debug mode option to debug issues in setup
- `+` Show RC codes only during debug mode enabled, hide them while taking survey.
- `+` Show link to user answers report when user trying to take already taken survey
- `+` Show print button to print user answers report
- `+` New feature to generate consolidated report with filtering selected user answers
- `+` New dropdown box to jump to desired page when taking survey
- `+` New option in responses list report to re-open a closed response
- `^` Rearranged some integration options in component options
- `^` Increased default size of the question title database column to 2048 bytes
- `^` Changes string "Recent Surveys" to "All Surveys"
- `*` Guest response cannot be finalized due to cache system
- `*` Show choice answers inline in reports page when form is shown as inline
- `*` Reorder questions do not save new ordering
- `*` Invite page unable to generate sef urls
- `*` Hiding title and description of survey still shows empty block
- `*` PDF report do not include textbox type questions
- `*` User is not allowed to take survey again even after the previous response is trashed
- `*` Survey could not be completed when using IE8 with compatibility mode
- `*` Surveys cannot be ordered using options
- `*` Removed deprecated constructor in acymailing plugin

### v4.2.3 (27-Sep-2016)

- `*` After update to last release, survey editor button causing error
- `*` Duplicate emails being sent for notifications

### v4.2.2 (26-Sep-2016)

- `+` New options to autofill username and email id from logged in user details in respective question types
- `+` Added user email in csv download for onymous surveys
- `+` New option to choose pdf font for generating reports and response pdf
- `^` Added new css class for customization for selected answer in results page
- `*` Toolbar dropdown toggle buttons do not hide in mobile view
- `*` Activity stream contains administrator url when survey is created from admin site
- `*` Show confidentiality message option is not shown
- `*` Disabling Show Title option hides survey description as well
- `*` Skip email queue option does not work on user responses

### v4.2.1 (08-Aug-2016)

- `+` Added new visualization with donut charts for grid consolidated report
- `^` Changed pie chart to donut chart in consolidated report
- `*` Username is not displayed in emails

### v4.2.0 (05-Aug-2016)

- `+` Added new option in Community Surveys plugin to send email notification to admin user group for all new responses
- `*` Data in name field is not duplicated when retaking the survey by same user
- `*` JS error on ajax response in form page
- `*` Surveys list items not aligned properly when html content present in description
- `*` PDF report shows one star less with multirating question
- `*` state field is not created during upgrade
- `*` User avatar is misaligned in bootstrap3 layouts
- `*` Joomla user id is not gets captured with AcyMailing invites
- `*` User display name toggle option is not available in new release

### v4.1.9 (12-June-2016)

- `*` Force Show template option could not be overridden
- `*` Pressing enter button in a survey page submits form causing survey to finish
- `*` PDF file download of consolidated report do not have .pdf extension
- `*` Chosen search won't find any results in selectboxes due to line breaks
- `*` Only 20 invitations are sent when inviting registered user groups
- `*` Reports module throws error when published on CB page

### v4.1.8 (08-May-2016)

- `+` Added option to skip email queue and send emails directly
- `*` Formatting of name question type is missing in csv report
- `*` Min/Max selections options are not working properly
- `*` Can't hide categories title

### v4.1.7 (24-Apr-2016)

- `+` New editor button plugin to insert survey into Joomla! articles
- `*` Unpublish button on survey details page shows error
- `*` Custom header do not show on survey pages
- `*` Dropdown box do not show properly in matching type question
- `*` Language strings not loaded in consolidated report module
- `*` Cancel button redirects to homepage
- `*` View Reports link is hidden to the users in admin site when survey is locked by author
- `*` Show end message before redirecting to custom redirect url
- `*` Rich textbox type question do not show view all textanswers link
- `*` Pressing enter keyboard button on a survey field do not work properly
- `*` Added "Show Cancel Button" option in admin form/options
- `*` Few individual survey option overrides do not apply to surveys

### v4.1.6 (07-Apr-2016)

- `*` Unable to set select box type question as mandatory
- `*` reCaptcha is broken after Joomla 3.5.1 upgrade

### v4.1.5 (01-Apr-2016)

- `^` Improved invite contact groups page with contacts pagination and filters
- `*` Star rating takes multiple clicks to select
- `*` Unable to save or delete survey

### v4.1.4 (22-03-2016)

- `^` Joomla 3.5 compatibility updates

### v4.1.2/3 (16-Mar-2016)

- `*` Content plugin throw error when show intro option is disabled
- `*` Export pdf option do not work when there is an image present in questions
- `*` Display survey in articles using content plugin throws error

### v4.1.1 (28-Feb-2016)

- `+` Support for Save2Copy from front-end survey form
- `+` Support for html content in question title
- `^` Changed social sharing buttons to display using corejoomla socials plugin
- `^` Automatically detect user id from the invite url even if user not logged in
- `*` Show Title option cannot hide title bar
- `*` Cannot create pdf response
- `*` Content plugin throws error
- `*` Wrong name in easysocial points rule causing points not getting awarded
- `*` Users with edit state permission cannot make survey online
- `*` Cancel button on reports section not working
- `*` Wrong message shown to users when the auto approval is disabled and the user survey is sent to approval
- `*` Date fields in consolidated survey report does not popup
- `*` Bar colors in consolidated report PDF download are not shown
- `*` Validations should be skipped on questions which are hidden with conditional rules

### v4.1.0 (07-Feb-2016)

- `+` Added advanced filter in responses list report
- `+` Added advanced filter in consolidated report
- `+` Added PDF download option in consolidated report
- `+` Added survey counts in categories page (Joomla 3.5 and above)
- `+` Added AlphaUserPoints autosearch rules file in package to allow auto scanning rules
- `+` Option to choose UI layout per survey basis along with global option
- `+` Links in My Responses list to point to user response details page
- `+` Support for awarding custom points per survey (admin only)
- `+` Support for restricting user responses based on country
- `*` PDF report not attached to the survey response emails
- `*` Cannot download response details in pdf
- `*` Copy survey option does not copy questions
- `*` Export to CSV does not support few unicode character sets, fixed
- `*` Show/hide previous button option do not work
- `*` Multirating question in results page do not show stars
- `*` Do not check geo location details when anonymous option is selected
- `*` Images in PDF export causes error
- `*` Cookie restriction do not work on certain conditions
- `*` Error shown if consolidated report module published on survey pages
- `*` Emails not sent to administrators after new response
- `*` reCaptcha does not show after migrating to v4.0.2
- `*` Conditional rules do not show when the questions loaded on form page
- `*` Google Chart does not show on consolidated report if many charts loaded on the page
- `*` Content plugins cannot be used with questions description
- `*` Categories do not show for authorized users on form page when survey created from category page
- `*` Survey start and end dates cannot be editable

### v4.0.2 (04-Dec-2015)

- `+` Added support for inviting EasySocial User Groups
- `+` Added configuration options to hide most of the optional elements on listing page
- `+` Show staus of the response in responses listing page on reports section
- `^` Show create survey button on toolbar only if user has create permission on atleast one category
- `^` Show survey start and end date fields on form page to survey author
- `*` Size of multirating stars is too small
- `*` Users with manage access canot send invitations to registered users
- `*` Users with manage access cannot unpublish survey
- `*` Users with edit own state permission cannot unpublish their surveys
- `*` Multiple response restriction options cannot be unset
- `*` Trending surveys on backend listing is empty
- `*` Few strings do not have language strings in language file
- `*` Address type and multirating questions cannot set as required

### v4.0.1 (25-Nov-2015)

- `+` Option to show/hide toolbar
- `^` Do not link title to survey page when survey is displayed through module or content plugin
- `^` Show total responses on each question in consolidated report.
- `^` Show only categories which user has create permission in form page
- `*` Star rating hints cannot be translated
- `*` Custom class names of question do not work
- `*` Survey responses do not populate on when an anonymous survey is reopened
- `*` Show question rule does not work after upgrade
- `*` Consolidated Report module shows error when published outside of component

### v4.0.0 (15-Nov-2015)

- `+` Ajax Responses: Surveys can now be taken without any page refresh, using ajax.
- `+` New Router: Now your survey URLs are more search engine friendly, you can even customize them using your menu items.
- `+` Two New Themes: Two new themes one for Bootstrap 2 and other for Bootstrap 3.
- `+` New content plugin to insert surveys in articles
- `+` 6 New Color Options: 6 color themes added, can be configured from options
- `+` New Rating question type is added
- `+` Email templates can be configured using new email templates page from the backend
- `+` Support for Joomla! Automatic Updates is added
- `+` Invitations page is redesigned to fix many bugs and adds end-to-end functionality on the same page.
- `+` Surveys listing pages on the backend is redesigned to match other Joomla core components and look and feel the same way. Multiple filtering options are added for easy navigation.
- `+` Front-end listing page is redesigned for better look and feel.
- `+` Support for trash and restore surveys is added.
- `+` New checks in place to disallow multiple users editing the same survey.
- `+` Now permissions can be configured at Global, Category or Survey level.
- `+` New permissions to allow/disallow editing own surveys, edit own survey state
- `+` Added a new page on the backend to show and manage the list of responses across all surveys.
- `+` Added support for export and import of the surveys.
- `+` Added support for Joomla automatic updates
- `-` Removed support for Joomla 2.5
- `+` New My Surveys page for front-end users to view and manage their surveys.
- `+` CjForum Support Added: Added the support for CjForum avatars, activity stream and points system.
- `+` A new plugin is introduced to customize emails, activity and points system events.
- `+` New configuration option to choose the default Joomla editor to use in the component
- `+` New configuration options to show/hide elements on front-end listing page and survey details page.
- `+` Survey specific configuration options to override global options
- `+` Permissions now can be configured at global, category and survey level
- `+` Now you can use avatars and user profile pages of two different supported systems
- `+` New daily trends report on survey reports dashboard
- `+` Redesigned locations report with locations shown on map
- `+` Redesigned browsers report page with browsers grouped by browser type. Support for export added.
- `+` Redesigned consolidated report, now can view all text responses on the same page.
- `+` Added support for importing and exporting surveys

## Version 3.x

### v3.8.4 (01-Oct-2015)

- `+` EasySocial stream support added
- `^` Joomla 2.5 compatibility updates
- `^` Display custom answers in consolidated report
- `-` Joomla 2.5 support ended, last update for Joomla 2.5
- `*` Custom answers not shown in consolidated report.
- `*` Activity stream after taking survey is not sent
- `*` Answers not displayed in order in consolidated report
- `*` Users with manage permissions cannot view reports link on front-end
- `*` New response notification is not being sent
- `*` Form page should show only categories with create permission
- `*` JavaScript error occur on respond page
- `*` Consolidated report produces error if no choice type questions present in survey

### v3.8.3 (03-June-2015)

- `*` Duplicate response id getting created for non-anonymous surveys

### v3.8.2 (16-May-2015)

- `*` User IDs in keys table gets reset when invitations sent
- `*` User id is not saved when inviting registered user groups
- `*` Show custom answers of all users in the consolidated report
- `*` Progress bar on response form should be shown in full width

### v3.8.1 (04-Apr-2015)

- `+` Added support to hide page header type questions using conditional rules
- `*` Editor not loading when a question is created using ajax
- `*` User id is not getting captured when survey keys are created using AcyMailing

### v3.8.0 (12-Mar-2015)

- `+` Added new options for questions to customize custom CSS classes for title, description, and question
- `+` Added new options to customize CSS classes
- `+` Added support for searching surveys by id.
- `+` Added custom regular expression validation support for textbox, textarea, and password type questions
- `*` Number of responses received disclosed when guest responses are allowed.
- `*` Response details do not auto-populate if the same response restarted later

### v3.7.6 (22-Jan-2015)

- `*` HotFix

### v3.7.5 (22-Jan-2015)

- `*` Validation rules for answered/unanswered rules does not work

### v3.7.4 (20-Jan-2015)

- `^` Front-end listing CSS adjustments

### v3.7.3 (18-Jan-2015)

- `*` Unable to take the private survey if intro text is disabled.
- `*` Question shown on same page with rule does not hide when an answer is deselected
- `*` Charts on consolidated survey page are not showing up
- `*` Charts does not load on reports page
- `*` CSV file splits the lines if question title or answer contain newline character
- `*` Unicode characters does not show properly on csv download
- `^` The width of custom answer textbox is too small

### v3.7.2 (14-Nov-2014)

- `*` Answers and questions cannot be sortable initially when survey created.
- `*` When answers are sorting, add answer button is also being sortable.
- `*` Printing user response report produces 401 error
- `*` Guests can see responses of other guest users.

### v3.7.1 (22-Oct-2014)

- `*` Questions form freezes when creating new question
- `*` Printing consolidated report hides progress bars
- `*` Added styles to move each question to separate page in print consolidated view
- `*` Added fixes for notice messages being displayed when error reporting turned on
- `*` Wrong column name of user id being inserted to keys table

### v3.7.0 (05-Oct-2014)

- `+` Added new configuration option to limit maximum image upload size for image questions
- `+` New conditional rule - Display question on same page based on
 the answer selected on other question

- `+` Performance improvements - added indexes to database tables
 for faster loading of data

- `+` New survey form option to enable/disable Save button
- `+` Lightbox display on click of the image in image choice
 questions arranged in row

- `+` Feature to enable tracking of guest users if they are invited through registered user groups invitation method
- `+` Option to enable or disable embed pdf report in admin/survey author emails when users respond to survey
- `*` Information icons are not shown on survey form page
- `*` Warning message of using usort on null value

### v3.6.9 (28-Aug-2014)

- `+` Sort answers in consolidated report by number of votes the answers received.
- `*` Min/max selections rule does not work properly when min selections set to 0
- `*` Missing language string for displaying survey not yet up message.

### v3.6.8 (04-Aug-2014)

- `*` Blank pdf report is being send through email when guest users responded to a survey.

### v3.6.7 (28-July-2014)

- `+` Attach PDF report in email to survey owner when a user respond to the survey
- `+` Range selection support for grid type questions to force users to answer only desired number of answers
- `+` Save button on response pages to allow users to draft save questions on the current page
- `+` Updated icons to new FontAwesome icons
- `*` Survey form module does not show new question types
- `*` Fixed issues with copy survey feature

### v3.6.6 (14-Jun-2014)

- `*` Multiple response restriction settings not copied when duplicating survey
- `*` Page title not copied to duplicated survey

### v3.6.5 (18-May-2014)

- `+` Added feature to display answers selected by user in consolidated (Courtesy)
- `+` EasySocial User Avatars, Profile Linking, Points System support
- `*` Shows wrong Community Surveys version

### v3.6.4 (30-Apr-2014)

- `*` Image is not being saved in image type question
- `*` Report can be viewable by users even if it is displayed in survey
- `*` JomSocial groups in invitation page are showing multiple times

### v3.6.3 (13-Mar-2014)

- `*` Survey not loaded on Survey Form module if the survey has only one page
- `*` Unable to respond to survey when the anonymous mode is selected

### v3.6.2 (11-Mar-2014)

- `*` Delete and drag buttons for questions are not shown on backend form

### v3.6.1 (05-Mar-2014)

- `^` Updated FontAwesome library to v4
- `*` Download PDF produces an error

### v3.6.0 (23-Jan-2014)

- `+` Restrict minimum and maximum allowable answers, a user can select
- `*` File upload in image question does not work on Safari
- `*` Unique global survey URL on admin page does not contain itemid

### v3.5.10 (14-Jan-2014)

- `*` Invitation URLs produced while creating on invite page are wrong
- `*` Blank value displayed at a number of votes block in the consolidated report
- `*` Private survey URL with the unique key does not work properly

### v3.5.9 (17-Dec-2013)

- `+` Support for image type questions in PDF export
- `*` User points not deducted for invitations, when points deduction enabled
- `*` Private survey cannot proceed from the intro page

### v3.5.8 (4-Dec-2013)

- `+` Ability to restrict survey listings by category through the menu item
- `^` Revamped new response handling with better error messages and better debugging
- `^` Joomla 3.2 support

### v3.5.7 (11-Nov-2013)

- `*` Survey not redirected to the redirect URL/report when the same user takes the survey again.

### v3.5.6 (23-Oct-2013)

- `+` Export images in image type questions to the pdf report
- `+` Send notification after user survey approved by admin

### v3.5.5 (21-Oct-2013)

- `*` Unique URLs containing "administrator" makes them unusable

### v3.5.4 (20-Oct-2013)

- `*` Error while sending admin notifications

### v3.5.2/v3.5.3 (08-Oct-2013)

- `+` Now you can add title to each page to identify pages easily
- `+` Reorder pages with drag and drop support
- `+` Select dates using calendar control on survey form
- `+` Copy survey
- `+` Zip code in address question type does not accept UK zip codes which may not be numeric
- `*` IP Address restriction not working
- `*` Survey key not exported in file downloaded from admin site reports section

### v3.5.1 (05-Sep-2013)

- `^` Added survey key in CSV download file
- `^` Record user identifiable information when inviting multiple users through invite page
- `*` Unpublished survey should not be accessible even through private URLs
- `*` Unicode characters not appearing in PDF download

### v3.5.0 (29-July-2013)

- `+` New question type: Name (Title, First Name, Last Name fields)
- `+` New question type: Email with proper validations
- `+` New question type: Calendar with date and time
- `+` New question type: Address including Full Name, Address Line 1 & 2, City, State, Zip, Country
- `+` Geo Map to display the heat map of all responses received on a survey'
- `+` User avatars on responses listing on front-end
- `+` Better organized question types toolbar on front-end form
- `+` Top Countries listing on back-end reporting page
- `*` Grid answers not ordered properly in CSV downloads
- `*` Questions in response form are not aligned properly on few old browsers
- `*` Missing language string for alerting when max responses limit is reached
- `*` User unable to view his response submitted through response details page
- `^` Grid columns in response details are not center aligned
- `^` Prefetch users profiles to reduce load on DB (available only on CjBlog & Kunena profiles).

### v3.3.9 (29-Jun-2013)

- `*` Unable to delete responses from front-end
- `^` Updated to use latest version of CjLib component

### v3.3.8 (17-Jun-2013)

- `+` Redirect guest users to login page if they are restricted from responding to surveys
- `*` Category list is not working

### v3.3.7 (23-May-2013)

- `+` Copy survey functionality on front-end
- `*` Unable to delete first page

### v3.3.6 (22-May-2013)

- `*` Custom page header is not showing on response page

### v3.3.5 (14-May-2013)

- `+` Language aware categories on front-end
- `*` Error message shown on response page for grid question
- `*` Unable to save contact if the email is already used

### v3.3.4 (19-Apr-2013)

- `*` HTML is stripped of in introtext box

### v3.3.3 (17-Apr-2013)

- `+` reCaptcha support for public surveys
- `+` Two new module positions in survey results page -  surveys-results-top, surveys-results-bottom

### v3.3.1/2 (09-Apr-2013)

- `*` Registered users cannot take anonymous surveys

### v3.3.0 (09-Apr-2013)

- `+` PDF report downloads
- `+` Per survey multiple vote restriction methods - cookie, ip, username
- `+` Copy question facility to duplicate existing questions
- `+` Configuration option to show/hide search box
- `+` Configuration option to show/hide response count box
- `+` Configuration option to show/hide survey meta information
- `*` Registered users not able to upload image for image answers in survey creation
- `*` Untranslated message is shown when an error occurred while taking the survey
- `*` Deleting responses in responses list will not delete them in the consolidated report

### v3.2.0 (03-Apr-2013)

- `+` Reports access and csv download access from the back-end
- `+` Configuration option to include user emails in csv download report (for registered users)
- `+` Permission settings now respect category-specific permission settings
- `+` Configuration option to turn on/off the toolbar on front-end
- `+` Configuration option to turn on/off the toolbar while user responding to survey
- `+` Configuration option to choose number of columns in which category list will be displayed on front-end
- `*` Question ordering resets when questions in another page are ordered
- `*` Filters in responses report redirects page to home page

### v3.1.5 (01-Apr-2013)

- `^` Center the response form and set max-width to display response form correctly on large screens.

### v3.1.4 (30-Mar-2013)

- `+` Ability to select survey creator from backend form
- `+` Display survey key in backend listing page for easy access
- `*` Text input questions can't be set as mandatory

### v3.1.3 (27-Mar-2013)

- `*` Copy survey button is not working
- `*` Survey URL link contains administrator uri in backend invite page
- `*` Cannot auto approve survey from front-end

### v3.1.2 (25-Mar-2013)

- `+` Select survey creator name from backend form to allow creation of surveys on different user name
- `*` Copy survey feature does not copy all fields.

### v3.1.1 (23-Mar-2013)

- `*` Unable to take survey from survey response layout.

### v3.1.0 (22-Mar-2013)

- `+` Back-end form. Now create and edit surveys from back-end as well.

### v3.0.4 (21-03-2013)

- `+` New "All Surveys" tab to view all surveys (for administrators only)
- `+` New survey option to show or hide progress bar (for multipage surveys only)
- `+` New survey option to allow use to select if notification about new responses be sent

### v3.0.3 (20-03-2013)

- `*` 500 error after user response if admin notification is enabled.

### v3.0.2 (19-Mar-2013)

- `+` New survey option to display confidentiality notice (enable it to make survey more transparent)
- `*` Missing language string in responses report
- `*` Email not sent to survey creator on new responses

### v3.0.1 (15-Mar-2013)

- `*` Menu item to individual survey form layout is missing

### v3.0.0 (14-Mar-2013)

- `+` Joomla 3 support
- `+` Full rewrite using Bootstrap framework
- `+` New "Select one image" and "Select multiple images" question types
- `+` New categories system to categorize surveys
- `+` Now conditional rules can be applied to choice, grid, image and textbox questions
- `+` New permission rule to moderate user surveys before they get published
- `+` New quick link to directly edit questions and skip editing survey options
- `+` Enhanced drag and drop support for questions in edit questions page
- `+` Invite AcyMailing lists support
- `+` New Skip Intro Page Survey option to let users see survey questions directly
- `+` New Back Navigation survey option to enable navigation to previous page in a multipage survey
- `+` New accordion view to quickly and easily edit questions
- `+` New Reports Dashboard page for users to view latest responses, daily response chart, quick statistics at one place
- `+` Enhanced consolidated report page to view report with bar chart and pie chart for quick access to results
- `+` New Pie chart result view of Operating Systems report
- `+` New administrator dashboard page
- `+` New permission rule to restrict users from editing own surveys
- `+` CjBlog avatar support
- `+` CjBlog points system support
- `+` Support for moving question to another page
- `+` CSV import function for importing contacts to address book

## Version 2.x

### v2.0.12 (08-Feb-2013)

- `*` Unable to send messages from the queue

### v2.0.11 (01-Feb-2013)

- `*` Updating other users survey with manage access changes username
- `*` Unable to delete other users survey responses with manage access.

### v2.0.10 (30-Jan-2013)

- `*` Page gets refresh after removing the page
- `*` Unable to save answers with value "0"

### v2.0.9 (24-Dec-2012)

- `+` Display page number of currently viewing page
- `+` Display progress bar of the pages with percent completed

### v2.0.8 (09-Dec-2012)

- `*` Invitations not being sent to Joomla user groups

### v2.0.7 (01-Dec-2012)

- `*` Survey redirect URL is not working

### v2.0.6 (20-Nov-2012)

- `*` 404 error is raised instead of 401 when unauthorized user access survey
- `*` Unable to reset publish up and publish down values

### v2.0.5 (16-Nov-2012)

- `*` Survey response URL is not SEO friendly
- `*` Typo in English language file corrected

### v2.0.4 (05-Nov-2012)

- `^` CjLib new API support changes

### v2.0.3 (27-Sep-2012)

- `*` Unable to save question description using WYSIWYG editor
- `*` Prevent form from being submitted twice while creating questions
- `*` Double quotes in responses causes CSV download file data corrupt.
- `*` Sort order of answers not followed in reports and response form

### v2.0.2 (03-Sep-2012)

- `+` Copy surveys from existing surveys
- `+` Find users based on email, name or username in registered user search in invite page
- `*` Public report access option is not working
- `*` Invalid report link is sent in administrator notifications
- `*` Language string typo correction

### v2.0.1 (27-Aug-2012)

- `*` Redirect URL is empty after editing survey
- `*` Administration pages not adhering to PHP 5 strict standards

### v2.0.0 (22-Aug-2012)

- `+` Scheduled email invitations
- `+` New question types - line by line checkbox and radios, rich text boxes
- `+` Save and re-populate the answers submitted by users when a survey is terminated in between and retaken
- `+` JomSocial groups invitations
- `+` Individual registered users invitations
- `+` Full front-end rewrite
- `+` Daily responses chart with Google charts v3
- `+` Searchable and editable responses listing table report
- `+` Location based report (country and city)
- `+` Device based report (browser and os)
- `+` Question Report - See all responses of a question
- `+` Improved consolidated report
- `+` New columns in CSV report download - country code, country name, city, browser and os
- `+` Drag and Drop re-ordering of questions in survey creation form
- `+` SEO meta title tags in all public facing pages
- `+` CJLib framework support
- `+` Community Surveys module update to support CJLib framework
- `+` Select jQuery UI theme right from component settings
- `*` Continue button is showing instead of Finish button in survey response form
- `*` Editing question deletes the answers and recreates new ones

## Version 1.x

### v1.7.8 (14-June-2012)

- `*` Public users cannot view results when public permissions are enabled
- `*` Error occurred while viewing results

### v1.7.7 (11-May-2012)

- `*` Unable to save HTML data in j2.5

### v1.7.6 (20-Apr-2012)

- `+` Survey Key field in CSV file download.
- `*` CSV file should only contain responses that are completed and not the ones in progress
- `*` v1.7.4 broken CSV download functionality

### v1.7.5 (10-Apr-2012)

- `*` Hotfix.

### v1.7.4 (06-Apr-2012)

- `+` View and delete responses received for a survey in backend. Track status of each response.
- `+` Debugging configuration option to debug issues in testing mode
- `*` Unable to publish/unpublish surveys in j2.5
- `*` Finish button is not showing when there is no more pages left in response
- `*` Default editor stripping of HTML content
- `*` Label tag not closed in survey response page causing issue with some browsers
- `*` Conditional rules does not show the page numbers which do not have multiple choice questions
- `*` Invalid poll closing date being shown while editing survey
- `*` Users with manage permissions cannot edit surveys of other users
- `*` Unable to invite registered users in j1.5

### v1.7.3 (27-Feb-2012)

- `*` The last page of survey response not showing finish button on a multi-page survey
- `*` Grid answers not rendered properly in csv download

### v1.7.2 (06-Jan-2012)

- `+` Send an email notification to the administrators about every new response to the surveys.
- `+` Send an email notification to the survey creator about the new response received by his survey.
- `*` Bug in setting cookie

### v1.7.0/1.7.1 (20-Nov-2011)

- `+` CSV Download of report
- `+` Survey specific option to show/hide Joomla template while users answering survey.
- `+` Joomla 1.7 compatibility
- `*` hot patch

### v1.5.2 & v1.6.1 (02-May-2011)

- `+` Skipping/conditional branching
- `+` Description for each question with rich editor support
- `+` Custom redirect url while completing survey
- `+` jQuery plugin v1.5.0 & v1.6.1 support
- `+` New dashboard page on admin component with version check
- `*` Can't edit maximum allowed responses

### v1.5.1 & v1.6.0 (27-Feb-2011)

- `+` Joomla 1.6 support
- `+` Built-in module positions. See documentation.
- `*` Continue button on survey response page is shrinked on YooTheme templates.

### v1.5.0 (26-Feb-2011)

- `+` Give points for filling in survey
- `+` BBCode Editor Support
- `+` WYSIWYG editor permission is now configurable
- `+` Delete Question capability
- `+` Sort questions capability
- `+` Delete surveys from backend
- `+` Show related surveys after completing survey response
- `+` Exclude selected keywords from related surveys
- `*` Email notification through contact groups is sent with same survey key
- `*` Multiple users cannot complete same survey on same machine with survey invitations
- `*` 401 error occurred if survey contain empty pages
- `*` Refreshing while creating survey shows error
- `*` Unpublished item still in view
- `*` Extra option AUP - Deduct points for creating

### v1.0.02 (12-Oct-2010)

- `*` Incorrect link is being sent for invitations
- `*` Allow only backend users to send invitations to Joomla user groups users.

### v1.0.01 (11-Oct-2010)

- `*` Incorrect IP address recorded for private surveys
- `*` Empty country names recorded for proxy addresses.
- `*` Added country codes for ISO Exceptional reserved country codes.
- `*` More meaningful name added for unknown country name in dashboard & reports

### v1.0.0

- `+` Initial release
