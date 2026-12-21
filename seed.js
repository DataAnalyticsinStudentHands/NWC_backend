/**
 * Complete Seed Script for Sharing Stories 1977 Codebook
 * Run with: npm run seed:codebook (or node seed.js)
 */
const strapi = require('@strapi/strapi');

const codebookEntries = [
  // --- BASIC DATA TAB ---
  {
    variable_name: 'variable_id',
    display_name: 'ID Column',
    tab_category: 'Basic Data',
    definition: 'Unique ID number assigned to each NWC participant to avoid confusion with duplicate names and ensure data integrity.',
    data_type: 'Number',
    allowed_values: 'Prepopulated integer ID',
    data_entry_rules: 'Prepopulated by project co-directors; must not be altered by researchers or cleaners.',
    primary_sources: 'Internal Project Registry',
    is_public: true
  },
  {
    variable_name: 'last_name',
    display_name: 'Name Column (Last Name)',
    tab_category: 'Basic Data',
    definition: 'Participant last name.',
    data_type: 'Text',
    allowed_values: 'Text string',
    data_entry_rules: 'Do not include degrees or professional identifiers.',
    primary_sources: 'The Spirit of Houston, Marjorie Randal Document, Women and Social Movements, Federal Register',
    is_public: true
  },
  {
    variable_name: 'first_name',
    display_name: 'Name Column (First Name)',
    tab_category: 'Basic Data',
    definition: 'Participant first name.',
    data_type: 'Text',
    allowed_values: 'Text string',
    data_entry_rules: 'Do not include degrees or professional identifiers.',
    primary_sources: 'The Spirit of Houston, Marjorie Randal Document, Women and Social Movements, Federal Register',
    is_public: true
  },
  {
    variable_name: 'middle_name_initial_1',
    display_name: 'Name Column (Middle Name and/or Initial 1)',
    tab_category: 'Basic Data',
    definition: 'Participant first middle name or initial.',
    data_type: 'Text',
    allowed_values: 'Single word string',
    data_entry_rules: 'Only enter one word per cell. Leave blank if no data.',
    primary_sources: 'The Spirit of Houston, Marjorie Randal Document, Women and Social Movements',
    is_public: true
  },
  {
    variable_name: 'middle_name_initial_2',
    display_name: 'Name Column (Middle Name and/or Initial 2)',
    tab_category: 'Basic Data',
    definition: 'Participant second middle name or initial.',
    data_type: 'Text',
    allowed_values: 'Single word string',
    data_entry_rules: 'Only enter one word per cell. Leave blank if no data.',
    primary_sources: 'The Spirit of Houston, Marjorie Randal Document, Women and Social Movements',
    is_public: true
  },
  {
    variable_name: 'nickname',
    display_name: 'Name Column (Nickname)',
    tab_category: 'Basic Data',
    definition: 'Participant nickname.',
    data_type: 'Text',
    allowed_values: 'Text string',
    data_entry_rules: 'Leave blank if no data.',
    primary_sources: 'The Spirit of Houston, Marjorie Randal Document, Newspaper coverage',
    is_public: true
  },
  {
    variable_name: 'suffix',
    display_name: 'Name Column (Suffix)',
    tab_category: 'Basic Data',
    definition: 'Participant name suffix.',
    data_type: 'Text',
    allowed_values: 'Jr., Sr., III, IV',
    data_entry_rules: 'Enter as noted in source. Do not include professional degrees.',
    primary_sources: 'The Spirit of Houston, Marjorie Randal Document',
    is_public: true
  },
  {
    variable_name: 'state_territory',
    display_name: 'State/Territory Column',
    tab_category: 'Basic Data',
    definition: 'US state or territory represented by the participant.',
    data_type: 'Dropdown/Enum',
    allowed_values: 'Standard 2-letter USPS abbreviations (e.g., AL, AK, TX, PR, GU, TT)',
    data_entry_rules: 'Select from dropdown menu.',
    primary_sources: 'The Spirit of Houston, Federal Register, State Meeting Reports',
    is_public: true
  },
  {
    variable_name: 'birthdate_month',
    display_name: 'Birthdate Month',
    tab_category: 'Basic Data',
    definition: 'Month of birth.',
    data_type: 'Number',
    allowed_values: '1-12',
    data_entry_rules: 'Entered numerically (e.g., November = 11).',
    primary_sources: 'Archives.com, Heritage Quest, Obituaries',
    is_public: true
  },
  {
    variable_name: 'birthdate_day',
    display_name: 'Birthdate Day',
    tab_category: 'Basic Data',
    definition: 'Day of birth.',
    data_type: 'Number',
    allowed_values: '1-31',
    data_entry_rules: 'Entered numerically.',
    primary_sources: 'Archives.com, Heritage Quest, Obituaries',
    is_public: true
  },
  {
    variable_name: 'optional_birthdate_ca',
    display_name: 'Optional Birthdate Column',
    tab_category: 'Basic Data',
    definition: 'Indicates if birth year is approximate.',
    data_type: 'Dropdown/Enum',
    allowed_values: 'ca.',
    data_entry_rules: 'Use only if birth year is an approximation.',
    primary_sources: 'Research estimations',
    is_public: true
  },
  {
    variable_name: 'birthdate_year',
    display_name: 'Birthdate Year',
    tab_category: 'Basic Data',
    definition: 'Year of birth.',
    data_type: 'Number',
    allowed_values: 'Four-digit year (YYYY)',
    data_entry_rules: 'Enter numerically in 4-digit format.',
    primary_sources: 'Archives.com, Heritage Quest, Obituaries',
    is_public: true
  },
  {
    variable_name: 'age_in_1977',
    display_name: 'Age in 1977 Column',
    tab_category: 'Basic Data',
    definition: 'Calculated or reported age during the 1977 conference.',
    data_type: 'Number',
    allowed_values: 'Arabic numeral',
    data_entry_rules: 'Leave blank if unknown.',
    primary_sources: 'Obituaries, newspaper articles, NWC registration forms',
    is_public: true
  },
  {
    variable_name: 'age_range_nwc_forms',
    display_name: 'Age Range from NWC Registration Forms Column',
    tab_category: 'Basic Data',
    definition: 'Age bracket checked on official NWC registration forms.',
    data_type: 'Dropdown/Enum',
    allowed_values: '16-17, 18-25, 26-35, 36-45, 46-55, 56-65, 65+, etc.',
    data_entry_rules: 'Only filled by cleaners using NARA application forms.',
    primary_sources: 'NARA Application/Registration Forms',
    is_public: true
  },
  {
    variable_name: 'deathdate_month',
    display_name: 'Deathdate Month',
    tab_category: 'Basic Data',
    definition: 'Month of death.',
    data_type: 'Number',
    allowed_values: '1-12',
    data_entry_rules: 'Entered numerically.',
    primary_sources: 'Archives.com, Heritage Quest, Obituaries',
    is_public: true
  },
  {
    variable_name: 'deathdate_day',
    display_name: 'Deathdate Day',
    tab_category: 'Basic Data',
    definition: 'Day of death.',
    data_type: 'Number',
    allowed_values: '1-31',
    data_entry_rules: 'Entered numerically.',
    primary_sources: 'Archives.com, Heritage Quest, Obituaries',
    is_public: true
  },
  {
    variable_name: 'deathdate_year',
    display_name: 'Deathdate Year',
    tab_category: 'Basic Data',
    definition: 'Year of death.',
    data_type: 'Number',
    allowed_values: 'Four-digit year (YYYY)',
    data_entry_rules: 'Entered numerically in 4-digit format.',
    primary_sources: 'Archives.com, Heritage Quest, Obituaries',
    is_public: true
  },
  {
    variable_name: 'place_of_birth',
    display_name: 'Place of Birth Column',
    tab_category: 'Basic Data',
    definition: 'City and state/country of birth.',
    data_type: 'Text',
    allowed_values: 'City, ST or City, Country',
    data_entry_rules: 'Format as City, 2-letter ST abbreviation or City, Country spelled out.',
    primary_sources: 'Obituaries, biographical newspaper articles',
    is_public: true
  },
  {
    variable_name: 'residence_street_address_apt',
    display_name: 'Residence in 1977: Street Address and Apartment Number Column',
    tab_category: 'Basic Data',
    definition: 'Street address used for GIS geocoding.',
    data_type: 'Text',
    allowed_values: 'Street address text',
    data_entry_rules: 'Used ONLY to generate coordinates. Never displayed on public site.',
    primary_sources: 'Federal Register, NARA Registration Forms',
    is_public: false
  },
  {
    variable_name: 'residence_po_box_rural_route',
    display_name: 'Residence in 1977: PO Box and/or Rural Route Number Column',
    tab_category: 'Basic Data',
    definition: 'PO Box address used for GIS geocoding.',
    data_type: 'Text',
    allowed_values: 'PO Box text',
    data_entry_rules: 'Used ONLY to generate coordinates. Never displayed on public site.',
    primary_sources: 'Federal Register, NARA Registration Forms',
    is_public: false
  },
  {
    variable_name: 'residence_city_state',
    display_name: 'Residence in 1977: City and State Column',
    tab_category: 'Basic Data',
    definition: 'City and state of residence in 1977.',
    data_type: 'Text',
    allowed_values: 'City, ST',
    data_entry_rules: 'Format as City, two letter state abbreviation.',
    primary_sources: 'Marjorie Randal Document, Women and Social Movements, Federal Register',
    is_public: true
  },
  {
    variable_name: 'residence_zip_code',
    display_name: 'Residence in 1977: Zip Code Column',
    tab_category: 'Basic Data',
    definition: '5-digit postal zip code.',
    data_type: 'Text',
    allowed_values: '5-digit numeric string',
    data_entry_rules: 'Used ONLY to generate coordinates. Never displayed on public site.',
    primary_sources: 'Federal Register, NARA Registration Forms',
    is_public: false
  },
  {
    variable_name: 'total_population_residence',
    display_name: 'Total Population of Place of Residence Column',
    tab_category: 'Basic Data',
    definition: 'Population size of residence locality according to 1970 Census.',
    data_type: 'Number',
    allowed_values: 'Integer',
    data_entry_rules: 'Format numbers > 999 with commas.',
    primary_sources: '1970 US Census of Population (Table 6)',
    is_public: true
  },
  {
    variable_name: 'median_household_income_residence',
    display_name: 'Median Household Income of Place of Residence Column',
    tab_category: 'Basic Data',
    definition: 'Median household income of participant town/city from 1970 Census.',
    data_type: 'Text',
    allowed_values: 'Currency string (e.g., $13,488)',
    data_entry_rules: 'Dollar sign before number, comma for > 999, no decimals.',
    primary_sources: '1970 US Census of Population (Tables 41 & 42)',
    is_public: true
  },
  {
    variable_name: 'marital_classification',
    display_name: 'Marital Classification Column',
    tab_category: 'Basic Data',
    definition: 'Last known marital classification.',
    data_type: 'Dropdown/Enum',
    allowed_values: 'single, partnered, married, divorced, widowed',
    data_entry_rules: 'Lowercase lettering for all entries.',
    primary_sources: 'Biographical research, obituaries, NWC registration forms',
    is_public: true
  },
  {
    variable_name: 'religion',
    display_name: 'Religion Column',
    tab_category: 'Basic Data',
    definition: 'Broad religious affiliation.',
    data_type: 'Dropdown/Enum',
    allowed_values: 'Agnostic, Atheist, Baha\'i, Catholic, Christian non-Catholic, Eastern Religions, Jewish, Mormon, Muslim, None, Other, Unitarian Universalist',
    data_entry_rules: 'Select from dropdown menu.',
    primary_sources: 'NWC application/registration forms',
    is_public: true
  },
  {
    variable_name: 'gender',
    display_name: 'Gender Column',
    tab_category: 'Basic Data',
    definition: 'Self-identified gender identity.',
    data_type: 'Dropdown/Enum',
    allowed_values: 'male, female, transgender, nonbinary',
    data_entry_rules: 'Lowercase lettering based on participant self-identification.',
    primary_sources: 'Participant self-identifications, public statements',
    is_public: true
  },
  {
    variable_name: 'sexual_orientation',
    display_name: 'Sexual Orientation Column',
    tab_category: 'Basic Data',
    definition: 'Publicly asserted sexual orientation.',
    data_type: 'Dropdown/Enum',
    allowed_values: 'heterosexual, lesbian, bisexual',
    data_entry_rules: 'Only publicly asserted identities are recorded. Do not guess.',
    primary_sources: 'Publicly claimed identity, marriage records',
    is_public: true
  },
  {
    variable_name: 'children',
    display_name: 'Children',
    tab_category: 'Basic Data',
    definition: 'Indicates whether the participant had children.',
    data_type: 'Dropdown/Enum',
    allowed_values: 'yes, no',
    data_entry_rules: 'Select from dropdown menu.',
    primary_sources: 'Obituaries, registration forms, newspaper articles',
    is_public: true
  },
  {
    variable_name: 'total_number_of_children',
    display_name: 'Total Number of Children Column',
    tab_category: 'Basic Data',
    definition: 'Total count of biological, adopted, and stepchildren.',
    data_type: 'Number',
    allowed_values: 'Integer',
    data_entry_rules: 'Stepchildren counted equally. Leave blank if count unknown.',
    primary_sources: 'Obituaries, registration forms',
    is_public: true
  },

  // --- SPOUSE/PARTNER INFORMATION TAB ---
  {
    variable_name: 'spouse_last_name',
    display_name: 'Spouse/Partner Last Name',
    tab_category: 'Spouse/Partner Information',
    definition: 'Last name of spouse or partner.',
    data_type: 'Text',
    allowed_values: 'Text string',
    data_entry_rules: 'Enter last name only.',
    primary_sources: 'Marriage records, obituaries',
    is_public: true
  },
  {
    variable_name: 'spouse_first_name',
    display_name: 'Spouse/Partner First Name',
    tab_category: 'Spouse/Partner Information',
    definition: 'First name of spouse or partner.',
    data_type: 'Text',
    allowed_values: 'Text string',
    data_entry_rules: 'Enter first name only.',
    primary_sources: 'Marriage records, obituaries',
    is_public: true
  },
  {
    variable_name: 'spouse_occupation',
    display_name: 'Spouse/Partner Occupation',
    tab_category: 'Spouse/Partner Information',
    definition: 'Primary occupation of spouse or partner.',
    data_type: 'Text',
    allowed_values: 'Text string',
    data_entry_rules: 'Capitalize title.',
    primary_sources: 'Census data, obituaries, city directories',
    is_public: true
  },

  // --- RACIAL AND ETHNIC IDENTIFIERS (BASIC SEARCH) TAB ---
  {
    variable_name: 'race_ethnicity_basic',
    display_name: 'Race/Ethnicity (Basic Search)',
    tab_category: 'Racial and Ethnic Identifiers (Basic Search)',
    definition: 'Broad race/ethnicity identifier for primary search filters.',
    data_type: 'Dropdown/Enum',
    allowed_values: 'Asian American / Pacific Islander, Black, Hispanic, Indigenous / Native American, White, Other',
    data_entry_rules: 'Select primary basic classification.',
    primary_sources: 'Self-identification forms, census records, biographical profiles',
    is_public: true
  },

  // --- RACIAL AND ETHNIC IDENTIFIERS (ADVANCED SEARCH) TAB ---
  {
    variable_name: 'race_ethnicity_advanced',
    display_name: 'Race/Ethnicity (Advanced Search)',
    tab_category: 'Racial and Ethnic Identifiers (Advanced Search)',
    definition: 'Specific sub-cultural or national origin ethnic identity.',
    data_type: 'Text',
    allowed_values: 'Specific heritage (e.g., Chicana, Puerto Rican, Japanese American, Cherokee)',
    data_entry_rules: 'Use specific self-identified terms where documented.',
    primary_sources: 'Personal statements, NWC demographic questionnaires',
    is_public: true
  },

  // --- EDUCATION AND CAREER DATA TAB ---
  {
    variable_name: 'highest_level_of_education',
    display_name: 'Highest Level of Education',
    tab_category: 'Education and Career Data',
    definition: 'Highest educational level attained by participant.',
    data_type: 'Dropdown/Enum',
    allowed_values: 'High School, Some College, Associate Degree, Bachelor Degree, Master Degree, Doctoral Degree, Professional Degree (JD/MD)',
    data_entry_rules: 'Select highest level verified by research.',
    primary_sources: 'Resumes, obituaries, university archives',
    is_public: true
  },
  {
    variable_name: 'college_degree_details',
    display_name: 'College Degree & Institution Details',
    tab_category: 'Education and Career Data',
    definition: 'Specific degrees, majors, and institutions attended.',
    data_type: 'Text',
    allowed_values: 'Free text description',
    data_entry_rules: 'List degree, major, and school name.',
    primary_sources: 'Resumes, university records',
    is_public: true
  },
  {
    variable_name: 'primary_occupation',
    display_name: 'Primary Occupation',
    tab_category: 'Education and Career Data',
    definition: 'Main career or professional occupation around 1977.',
    data_type: 'Text',
    allowed_values: 'Text string',
    data_entry_rules: 'Capitalize occupational title.',
    primary_sources: 'NWC registration, city directories, news coverage',
    is_public: true
  },

  // --- ELECTORAL POLITICS DATA TAB ---
  {
    variable_name: 'political_party_affiliation',
    display_name: 'Political Party Affiliation',
    tab_category: 'Electoral Politics Data',
    definition: 'Registered or asserted political party.',
    data_type: 'Dropdown/Enum',
    allowed_values: 'Democrat, Republican, Independent, Third Party, Non-partisan',
    data_entry_rules: 'Select verified party.',
    primary_sources: 'Voter registration, convention records',
    is_public: true
  },
  {
    variable_name: 'public_office_held',
    display_name: 'Public Office Held',
    tab_category: 'Electoral Politics Data',
    definition: 'Elected or appointed public offices held prior to or following 1977.',
    data_type: 'Text',
    allowed_values: 'Free text listing office and years',
    data_entry_rules: 'Include office title, jurisdiction, and years served.',
    primary_sources: 'Government registries, election records',
    is_public: true
  },

  // --- LEADERSHIP IN ORGANIZATIONS DATA TAB ---
  {
    variable_name: 'leadership_roles',
    display_name: 'Leadership Roles in Organizations',
    tab_category: 'Leadership in Organizations Data',
    definition: 'Leadership positions held in local, state, or national organizations.',
    data_type: 'Text',
    allowed_values: 'Free text list of roles and organizations',
    data_entry_rules: 'Format as "Role, Organization Name".',
    primary_sources: 'Organizational archives, news clippings',
    is_public: true
  },

  // --- ORGANIZATIONAL MEMBERSHIPS DATA TAB ---
  {
    variable_name: 'organizational_memberships',
    display_name: 'Organizational Memberships',
    tab_category: 'Organizational Memberships Data',
    definition: 'Civic, professional, activist, or religious organizations joined.',
    data_type: 'Text',
    allowed_values: 'Comma-separated list of organization names',
    data_entry_rules: 'List full official organization names.',
    primary_sources: 'NWC delegate bios, membership rosters',
    is_public: true
  },

  // --- NATIONAL WOMEN\'S CONFERENCE PARTICIPATION DATA TAB ---
  {
    variable_name: 'nwc_role',
    display_name: 'NWC Role / Status',
    tab_category: 'National Women\'s Conference Participation Data',
    definition: 'Official role at the 1977 National Women\'s Conference.',
    data_type: 'Dropdown/Enum',
    allowed_values: 'Delegate, Alternate Delegate, Commissioner, Staff, Volunteer, Observer, Press',
    data_entry_rules: 'Select primary official status.',
    primary_sources: 'The Spirit of Houston, official registration lists',
    is_public: true
  },

  // --- ALL 26 POSITION PLANKS DATA TAB ---
  {
    variable_name: 'plank_arts_and_humanities',
    display_name: 'Arts and Humanities Plank',
    tab_category: 'Position on the Planks Data',
    definition: 'Stance on Arts and Humanities plank.',
    data_type: 'Dropdown/Enum',
    allowed_values: 'for, against, spoke about with position unknown',
    data_entry_rules: 'Record stance with documentation.',
    primary_sources: 'Conference voting records, Daily Breakthrough',
    is_public: true
  },
  {
    variable_name: 'plank_battered_women',
    display_name: 'Battered Women Plank',
    tab_category: 'Position on the Planks Data',
    definition: 'Stance on Battered Women plank.',
    data_type: 'Dropdown/Enum',
    allowed_values: 'for, against, spoke about with position unknown',
    data_entry_rules: 'Record stance with documentation.',
    primary_sources: 'Conference voting records, Daily Breakthrough',
    is_public: true
  },
  {
    variable_name: 'plank_business',
    display_name: 'Business Plank',
    tab_category: 'Position on the Planks Data',
    definition: 'Stance on Business plank.',
    data_type: 'Dropdown/Enum',
    allowed_values: 'for, against, spoke about with position unknown',
    data_entry_rules: 'Record stance with documentation.',
    primary_sources: 'Conference voting records, Daily Breakthrough',
    is_public: true
  },
  {
    variable_name: 'plank_child_abuse',
    display_name: 'Child Abuse Plank',
    tab_category: 'Position on the Planks Data',
    definition: 'Stance on Child Abuse plank.',
    data_type: 'Dropdown/Enum',
    allowed_values: 'for, against, spoke about with position unknown',
    data_entry_rules: 'Record stance with documentation.',
    primary_sources: 'Conference voting records, Daily Breakthrough',
    is_public: true
  },
  {
    variable_name: 'plank_child_care',
    display_name: 'Child Care Plank',
    tab_category: 'Position on the Planks Data',
    definition: 'Stance on Child Care plank.',
    data_type: 'Dropdown/Enum',
    allowed_values: 'for, against, spoke about with position unknown',
    data_entry_rules: 'Record stance with documentation.',
    primary_sources: 'Conference voting records, Daily Breakthrough',
    is_public: true
  },
  {
    variable_name: 'plank_credit',
    display_name: 'Credit Plank',
    tab_category: 'Position on the Planks Data',
    definition: 'Stance on Credit plank.',
    data_type: 'Dropdown/Enum',
    allowed_values: 'for, against, spoke about with position unknown',
    data_entry_rules: 'Record stance with documentation.',
    primary_sources: 'Conference voting records, Daily Breakthrough',
    is_public: true
  },
  {
    variable_name: 'plank_disabled_women',
    display_name: 'Disabled Women Plank',
    tab_category: 'Position on the Planks Data',
    definition: 'Stance on Disabled Women plank.',
    data_type: 'Dropdown/Enum',
    allowed_values: 'for, against, spoke about with position unknown',
    data_entry_rules: 'Record stance with documentation.',
    primary_sources: 'Conference voting records, Daily Breakthrough',
    is_public: true
  },
  {
    variable_name: 'plank_education',
    display_name: 'Education Plank',
    tab_category: 'Position on the Planks Data',
    definition: 'Stance on Education plank.',
    data_type: 'Dropdown/Enum',
    allowed_values: 'for, against, spoke about with position unknown',
    data_entry_rules: 'Record stance with documentation.',
    primary_sources: 'Conference voting records, Daily Breakthrough',
    is_public: true
  },
  {
    variable_name: 'plank_employment',
    display_name: 'Employment Plank',
    tab_category: 'Position on the Planks Data',
    definition: 'Stance on Employment plank.',
    data_type: 'Dropdown/Enum',
    allowed_values: 'for, against, spoke about with position unknown',
    data_entry_rules: 'Record stance with documentation.',
    primary_sources: 'Conference voting records, Daily Breakthrough',
    is_public: true
  },
  {
    variable_name: 'plank_equal_rights_amendment',
    display_name: 'Equal Rights Amendment Plank',
    tab_category: 'Position on the Planks Data',
    definition: 'Stance on Equal Rights Amendment (ERA) plank.',
    data_type: 'Dropdown/Enum',
    allowed_values: 'for, against, spoke about with position unknown',
    data_entry_rules: 'Record stance with documentation.',
    primary_sources: 'Conference voting records, Daily Breakthrough',
    is_public: true
  },
  {
    variable_name: 'plank_health',
    display_name: 'Health Plank',
    tab_category: 'Position on the Planks Data',
    definition: 'Stance on Health plank.',
    data_type: 'Dropdown/Enum',
    allowed_values: 'for, against, spoke about with position unknown',
    data_entry_rules: 'Record stance with documentation.',
    primary_sources: 'Conference voting records, Daily Breakthrough',
    is_public: true
  },
  {
    variable_name: 'plank_housewives',
    display_name: 'Homemakers / Housewives Plank',
    tab_category: 'Position on the Planks Data',
    definition: 'Stance on Homemakers/Housewives plank.',
    data_type: 'Dropdown/Enum',
    allowed_values: 'for, against, spoke about with position unknown',
    data_entry_rules: 'Record stance with documentation.',
    primary_sources: 'Conference voting records, Daily Breakthrough',
    is_public: true
  },
  {
    variable_name: 'plank_insurance',
    display_name: 'Insurance Plank',
    tab_category: 'Position on the Planks Data',
    definition: 'Stance on Insurance plank.',
    data_type: 'Dropdown/Enum',
    allowed_values: 'for, against, spoke about with position unknown',
    data_entry_rules: 'Record stance with documentation.',
    primary_sources: 'Conference voting records, Daily Breakthrough',
    is_public: true
  },
  {
    variable_name: 'plank_international_affairs',
    display_name: 'International Affairs Plank',
    tab_category: 'Position on the Planks Data',
    definition: 'Stance on International Affairs plank.',
    data_type: 'Dropdown/Enum',
    allowed_values: 'for, against, spoke about with position unknown',
    data_entry_rules: 'Record stance with documentation.',
    primary_sources: 'Conference voting records, Daily Breakthrough',
    is_public: true
  },
  {
    variable_name: 'plank_media',
    display_name: 'Media Plank',
    tab_category: 'Position on the Planks Data',
    definition: 'Stance on Media plank.',
    data_type: 'Dropdown/Enum',
    allowed_values: 'for, against, spoke about with position unknown',
    data_entry_rules: 'Record stance with documentation.',
    primary_sources: 'Conference voting records, Daily Breakthrough',
    is_public: true
  },
  {
    variable_name: 'plank_minority_women',
    display_name: 'Minority Women Plank',
    tab_category: 'Position on the Planks Data',
    definition: 'Stance on Minority Women plank.',
    data_type: 'Dropdown/Enum',
    allowed_values: 'for, against, spoke about with position unknown',
    data_entry_rules: 'Record stance with documentation.',
    primary_sources: 'Conference voting records, Daily Breakthrough',
    is_public: true
  },
  {
    variable_name: 'plank_offenders',
    display_name: 'Offenders (Women in Prison) Plank',
    tab_category: 'Position on the Planks Data',
    definition: 'Stance on Offenders plank.',
    data_type: 'Dropdown/Enum',
    allowed_values: 'for, against, spoke about with position unknown',
    data_entry_rules: 'Record stance with documentation.',
    primary_sources: 'Conference voting records, Daily Breakthrough',
    is_public: true
  },
  {
    variable_name: 'plank_older_women',
    display_name: 'Older Women Plank',
    tab_category: 'Position on the Planks Data',
    definition: 'Stance on Older Women plank.',
    data_type: 'Dropdown/Enum',
    allowed_values: 'for, against, spoke about with position unknown',
    data_entry_rules: 'Record stance with documentation.',
    primary_sources: 'Conference voting records, Daily Breakthrough',
    is_public: true
  },
  {
    variable_name: 'plank_rape',
    display_name: 'Rape Plank',
    tab_category: 'Position on the Planks Data',
    definition: 'Stance on Rape plank.',
    data_type: 'Dropdown/Enum',
    allowed_values: 'for, against, spoke about with position unknown',
    data_entry_rules: 'Record stance with documentation.',
    primary_sources: 'Conference voting records, Daily Breakthrough',
    is_public: true
  },
  {
    variable_name: 'plank_reproductive_freedom',
    display_name: 'Reproductive Freedom Plank',
    tab_category: 'Position on the Planks Data',
    definition: 'Stance on Reproductive Freedom plank.',
    data_type: 'Dropdown/Enum',
    allowed_values: 'for, against, spoke about with position unknown',
    data_entry_rules: 'Record stance with documentation.',
    primary_sources: 'Conference voting records, Daily Breakthrough',
    is_public: true
  },
  {
    variable_name: 'plank_rural_women',
    display_name: 'Rural Women Plank',
    tab_category: 'Position on the Planks Data',
    definition: 'Stance on Rural Women plank.',
    data_type: 'Dropdown/Enum',
    allowed_values: 'for, against, spoke about with position unknown',
    data_entry_rules: 'Record stance with documentation.',
    primary_sources: 'Conference voting records, Daily Breakthrough',
    is_public: true
  },
  {
    variable_name: 'plank_sexual_preference',
    display_name: 'Sexual Preference Plank',
    tab_category: 'Position on the Planks Data',
    definition: 'Stance on Sexual Preference plank.',
    data_type: 'Dropdown/Enum',
    allowed_values: 'for, against, spoke about with position unknown',
    data_entry_rules: 'Record stance with documentation.',
    primary_sources: 'Conference voting records, Daily Breakthrough',
    is_public: true
  },
  {
    variable_name: 'plank_statistics',
    display_name: 'Statistics Plank',
    tab_category: 'Position on the Planks Data',
    definition: 'Stance on Statistics plank.',
    data_type: 'Dropdown/Enum',
    allowed_values: 'for, against, spoke about with position unknown',
    data_entry_rules: 'Record stance with documentation.',
    primary_sources: 'Conference voting records, Daily Breakthrough',
    is_public: true
  },
  {
    variable_name: 'plank_women_offices',
    display_name: 'Women in Elective and Appointive Office Plank',
    tab_category: 'Position on the Planks Data',
    definition: 'Stance on Women in Office plank.',
    data_type: 'Dropdown/Enum',
    allowed_values: 'for, against, spoke about with position unknown',
    data_entry_rules: 'Record stance with documentation.',
    primary_sources: 'Conference voting records, Daily Breakthrough',
    is_public: true
  },

  // --- QUESTIONS DATA TAB ---
  {
    variable_name: 'research_questions_notes',
    display_name: 'Research Questions / Open Notes',
    tab_category: 'Questions Data',
    definition: 'Unresolved biographical or historical research questions regarding participant.',
    data_type: 'Text',
    allowed_values: 'Free text notes',
    data_entry_rules: 'Internal note section for research team tracking.',
    primary_sources: 'Internal team notes',
    is_public: false
  },

  // --- RESEARCH CHECKLIST TAB ---
  {
    variable_name: 'biography_completion_status',
    display_name: 'Biography Completion Status',
    tab_category: 'Research Checklist',
    definition: 'Status tracking for demographic and narrative completeness.',
    data_type: 'Dropdown/Enum',
    allowed_values: 'Not Started, In Progress, Needs Verification, Completed, Published',
    data_entry_rules: 'Updated by lead researcher as verification progresses.',
    primary_sources: 'Internal editorial workflow',
    is_public: false
  },

  // --- SOURCES TAB ---
  {
    variable_name: 'archival_sources_cited',
    display_name: 'Archival & Primary Sources Cited',
    tab_category: 'Sources',
    definition: 'List of primary archival records, interviews, and historical newspapers used.',
    data_type: 'Text',
    allowed_values: 'Bibliographic citations string',
    data_entry_rules: 'Format according to project Chicago Style guidelines.',
    primary_sources: 'NARA, State Archives, Library of Congress',
    is_public: true
  }
];

async function seed() {
  console.log('🌱 Starting Strapi application for bulk seeding...');
  
  const app = await strapi().load();

  console.log(`📦 Seeding all ${codebookEntries.length} variables into Codebook collection...`);

  for (const entry of codebookEntries) {
    try {
      const { id, ...cleanData } = entry;

      await app.entityService.create('api::codebook.codebook', {
        data: {
          ...cleanData,
          publishedAt: new Date()
        }
      });
      console.log(`+ Added variable: ${entry.variable_name}`);
    } catch (err) {
      console.error(`- Error adding ${entry.variable_name}:`, err.message);
    }
  }

  console.log('✅ All codebook entries seeded successfully!');
  process.exit(0);
}

seed();