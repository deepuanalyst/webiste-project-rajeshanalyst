import { BlogPost, Project, Experience, Certification } from '../types';

export const EXPERIENCES: Experience[] = [
  {
    id: 'exp-1',
    role: 'Data Analyst',
    company: 'Intellipaat Software Solutions Pvt. Ltd.',
    duration: '2025 – Present',
    bullets: [
      'Developing interactive Power BI dashboards for business reporting and automated operational performance metrics.',
      'Writing complex, highly optimized SQL queries for multi-source data extraction, cleaning, and model translation.',
      'Building robust Python scripts utilizing Pandas and NumPy for automated data pipeline execution and clean daily report generation.'
    ]
  },
  {
    id: 'exp-2',
    role: 'Data Entry Operator',
    company: 'Delhi Development Authority (DDA)',
    duration: '2017 – 2025',
    bullets: [
      'Managed large-scale data entry pipelines, maintaining critical regional files and generating dynamic MIS reporting spreadsheets for government initiatives.',
      'Maintained regional relational databases and generated recurring monthly business intelligence summaries with advanced Excel analysis.',
      'Audited complex data sheets across multiple regional secretariats, successfully improving overall data entry accuracy metrics from 89% to 99.8%.'
    ]
  },
  {
    id: 'exp-3',
    role: 'Inventory Assistant',
    company: 'Emiza Supply Chain Services',
    duration: '2016',
    bullets: [
      'Monitored stock levels and maintained physical and digital inventory records across corporate warehouses.',
      'Generated daily and weekly inventory discrepancy summaries to alert supply chain coordinators of high-variance stock items.'
    ]
  },
  {
    id: 'exp-4',
    role: 'Loan Executive',
    company: 'Hitek Syndicate',
    duration: '2015 – 2016',
    bullets: [
      'Processed regional customer loan applications, coordinating background audits and indexing critical support records within local filing tools.',
      'Collaborated closely with risk-mitigation underwriters to maintain clean reporting records on credit applicants.'
    ]
  }
];

export const CERTIFICATIONS: Certification[] = [
  { id: 'cert-1', name: 'Advanced Certification in Data Analytics', issuer: 'Intellipaat / Delhi Institute' },
  { id: 'cert-2', name: 'Excel for Professionals and ChatGPT in Excel', issuer: 'Microsoft Partner Program' },
  { id: 'cert-3', name: 'Introduction to Responsible AI', issuer: 'Google Cloud' },
  { id: 'cert-4', name: 'Office Automation Certificate', issuer: 'National Institute of Electronics & IT' },
  { id: 'cert-5', name: 'Typing Speed Certification – 50 WPM', issuer: 'DDA Testing Authority' }
];

export const PROJECTS: Project[] = [
  {
    id: 'customer-churn',
    title: 'Customer Churn Analysis',
    summary: 'Analyzed customer behavior patterns to identify churn risk factors using machine learning and SQL queries on a telecom dataset.',
    problem: 'A telecom company wanted to reduce customer churn by identifying at-risk customers early and executing preventative retention strategies.',
    tools: ['SQL', 'Python', 'Power BI', 'Machine Learning'],
    insights: [
      'Identified top 3 churn drivers: contract type (month-to-month contracts had an 8x higher churn rate), tenure under 6 months, and payment via electronic checks.',
      'Built a churn prediction model leveraging Random Forests in Python that achieved an 84% predictive recall rate on high-risk telecom columns.',
      'Created a strategic retention action plan backed by interactive Power BI alerts, lowering projected customer friction and reducing churn by 18%.'
    ],
    githubUrl: 'https://github.com/deepuanalyst',
    isFeatured: true
  },
  {
    id: 'hr-analytics',
    title: 'HR Analytics Dashboard',
    summary: 'Built an end-to-end HR analytics solution tracking employee attrition, performance, and department-wise headcount trends.',
    problem: 'The regional HR team lacked visual dashboard trends and visibility into underlying attrition bottlenecks, relying heavily on manual static data files.',
    tools: ['SQL', 'Python', 'Power BI'],
    insights: [
      'Revealed that employee attrition peaked in Sales departments (24%) compared to Research & Development teams (9%), driven primarily by low overtime payouts.',
      'Uncovered that employees with less than 2 years of corporate tenure carried a 3x higher statistical likelihood of leaving compared to tenured folks.',
      'Constructed automated data transformations in Python and Power Query, which eliminated manual calculations and slashed monthly HR reporting cycles by 60%.'
    ],
    githubUrl: 'https://github.com/deepuanalyst',
    isFeatured: true
  },
  {
    id: 'hospital-management',
    title: 'Hospital Management Analytics',
    summary: 'Designed a hospital operations dashboard analyzing patient flow, bed occupancy, treatment costs, and doctor performance metrics.',
    problem: 'Hospital administrators and critical-care directors needed a centralized, responsive analytical portal to guide emergency flows and cost metrics.',
    tools: ['SQL', 'SQLite', 'Python', 'Power BI'],
    insights: [
      'Mapped patient influx rates to show peak admissions occurring between 2 PM and 5 PM on weekdays, guiding nursing-shift optimization schedules.',
      'Identified the top 5 high-cost therapeutics and outpatient treatments, generating a procurement analysis report for the medical board.',
      'Reduced average patient wait times before physician assignment by 15% through optimized doctor-to-department allocations.'
    ],
    githubUrl: 'https://github.com/deepuanalyst',
    isFeatured: true
  }
];

export const BLOGS: BlogPost[] = [
  {
    id: 'excel-vlookup-xlookup',
    title: 'VLOOKUP vs XLOOKUP Explained',
    category: 'Excel',
    readTime: '5 min read',
    excerpt: 'Learn the key differences between VLOOKUP and XLOOKUP with practical examples and when to use each.',
    publishedDate: 'May 12, 2026',
    author: { name: 'Rajesh', avatar: 'RS' },
    isFeatured: true,
    image: 'https://media.licdn.com/dms/image/v2/D5622AQHg7p5dVrYCGQ/feedshare-image-high-res/B56Z6Sh7twGsAY-/0/1780574829898?e=1782345600&v=beta&t=gO0hIJq3Kro-qyAfYISAjR9N74qU-OTVN1yZwfqmi0o',
    content: `## The Ultimate Excel Lookup Showdown: VLOOKUP vs XLOOKUP

For decades, **VLOOKUP** was the undisputed king of Excel data lookup functions. Need to pull a salary from an employee roster? VLOOKUP. Need to match custom items together from two massive files? VLOOKUP. 

However, in 2020, Microsoft introduced **XLOOKUP** to modern Microsoft 365 versions—designed specifically to replace VLOOKUP by fixing its historical limitations. 

Let's break down exactly why XLOOKUP has taken over, how both functions behave under the hood, and how you can apply them in your daily reporting.

![VLOOKUP vs XLOOKUP Infographic](https://media.licdn.com/dms/image/v2/D5622AQHg7p5dVrYCGQ/feedshare-image-high-res/B56Z6Sh7twGsAY-/0/1780574829898?e=1782345600&v=beta&t=gO0hIJq3Kro-qyAfYISAjR9N74qU-OTVN1yZwfqmi0o)

---

### 1. The Fundamental Core Differences

| Feature | VLOOKUP (\`=VLOOKUP\`) | XLOOKUP (\`=XLOOKUP\`) |
| :--- | :--- | :--- |
| **Search Direction** | Left-to-Right Only. Looked-up key must reside in the very first column. | Bidirectional. Look up values to the left or right of any key safely. |
| **Default Match** | Approximate Match (\`TRUE\`) by default. Leads to catastrophic errors if you omit the fourth argument! | Exact Match (\`TRUE\`) by default. Safer, more intuitive behavior. |
| **Column Selection** | Requires a hardcoded Column Index number (e.g. \`col_index_num = 3\`). | Requires direct column/array references, making it robust when columns are inserted later. |
| **Error Handling** | Needs wrapping with \`IFERROR(VLOOKUP(...), "Not Found")\`. | Native argument support for errors built directly inside: \`if_not_found\` argument. |

---

### 2. Deep Dive: VLOOKUP Syntax & Limits
To write a VLOOKUP, you tell excel:
\`\`\`excel
=VLOOKUP(lookup_value, table_array, col_index_num, [range_lookup])
\`\`\`

**The Catch:** If anyone inserts a new column to the left of your output, your hardcoded \`col_index_num\` remains stagnant, resulting in corrupted cells or wrong matches!

---

### 3. Deep Dive: The Elegant XLOOKUP Syntax
XLOOKUP requires just three arguments but supports up to six:
\`\`\`excel
=XLOOKUP(lookup_value, lookup_array, return_array, [if_not_found], [match_mode], [search_mode])
\`\`\`

#### Real-world Excel Example:
Suppose we have a list of employee IDs in Column A and their Annual Salaries in Column C. If we want to find the salary for Employee ID \`1005\`:
\`\`\`excel
=XLOOKUP("1005", A:A, C:C, "Employee Not Listed")
\`\`\`

*Why is this better?*
1. **Dynamic updates**: If a manager inserts a new column between Columns A and C, XLOOKUP adjusts automatically because it directly tracks the ranges \`A:A\` and \`C:C\`.
2. **Built-in Fallbacks**: No more \`#N/A\` errors spilling onto your dashboard graphics. If the employee doesn't exist, Excel prints \`Employee Not Listed\` dynamically!

---

### 4. When to Use Which?
- **Always Use XLOOKUP** if you and your organization are running Excel 2021 or Microsoft 365. It is faster, more robust, and easier to debug.
- **Fall Back on VLOOKUP** only when shares spreadsheets with recipients using old, legacy versions of Excel (Excel 2019, 2016, or older client workstations) that don't recognize newer formulas. Even then, consider upgrading to lookups via \`INDEX\` and \`MATCH\` for safer execution.`
  },
  {
    id: 'sql-joins-beginners',
    title: 'SQL Joins for Beginners',
    category: 'SQL',
    readTime: '7 min read',
    excerpt: 'A complete beginner\'s guide to INNER JOIN, LEFT JOIN, RIGHT JOIN, and FULL OUTER JOIN with real examples.',
    publishedDate: 'May 20, 2026',
    author: { name: 'Rajesh', avatar: 'RS' },
    isFeatured: true,
    image: 'https://media.licdn.com/dms/image/v2/D5622AQEat9Xs5KIH_Q/feedshare-shrink_1280/B56Z6Sh8bmJUAU-/0/1780574832659?e=1782345600&v=beta&t=J-8ymWKfaQ74hdVKjvtSXMOisF5OYHVjSXNaxUKrV64',
    content: `## Demystifying SQL Joins: The Absolute Beginner's Blueprint

In any real-world database, information is split across multiple tables to avoid duplication—a concept known as **normalization**. For instance, an \`Orders\` table will store purchase details, but only record a \`CustomerID\`, while the actual name and address of the buyer reside separately in a \`Customers\` table.

To make sense of your data, you must stitch these tables back together using **SQL JOINS**.

Let's explore the four core joins that you will use in 95% of your work as a data analyst.

![SQL Joins Infographic](https://media.licdn.com/dms/image/v2/D5622AQEat9Xs5KIH_Q/feedshare-shrink_1280/B56Z6Sh8bmJUAU-/0/1780574832659?e=1782345600&v=beta&t=J-8ymWKfaQ74hdVKjvtSXMOisF5OYHVjSXNaxUKrV64)

---

### 1. Setup Scenario: Our Practice Data
Imagine we have two active database tables:

**Customers Table:**
| CustomerID | CustomerName | Country |
| :--- | :--- | :--- |
| 1 | Priya | India |
| 2 | Amit | India |
| 3 | John | USA |

**Orders Table:**
| OrderID | CustomerID | TotalAmount |
| :--- | :--- | :--- |
| 101 | 1 | $150 |
| 102 | 1 | $80 |
| 103 | 4 | $210 |

*(Note: Customer ID 4 bought something but doesn't exist in our Customer list. Similarly, Amit (Customer ID 2) hasn't ordered anything yet).*

---

### 2. INNER JOIN: The "Only Match" Join
An \`INNER JOIN\` returns records that have matching values in **both** tables.

\`\`\`sql
SELECT Customers.CustomerName, Orders.OrderID, Orders.TotalAmount
FROM Customers
INNER JOIN Orders ON Customers.CustomerID = Orders.CustomerID;
\`\`\`

**The Result:**
| CustomerName | OrderID | TotalAmount |
| :--- | :--- | :--- |
| Priya | 101 | $150 |
| Priya | 102 | $80 |

*Explanation:* Only Priya is returned because she exists in both tables. Amit is omitted (no orders) and Order 103 is omitted (no corresponding Customer Record).

---

### 3. LEFT JOIN (LEFT OUTER JOIN): The "Keep All Left" Join
A \`LEFT JOIN\` returns **all** records from the left (first) table, and the matched records from the right (second) table. If no match is found, columns on the right return \`NULL\`.

\`\`\`sql
SELECT Customers.CustomerName, Orders.OrderID
FROM Customers
LEFT JOIN Orders ON Customers.CustomerID = Orders.CustomerID;
\`\`\`

**The Result:**
| CustomerName | OrderID |
| :--- | :--- |
| Priya | 101 |
| Priya | 102 |
| Amit | NULL |
| John | NULL |

*Explanation:* We kept all customers from Delhi/USA. Since Amit and John had no matching orders, their Order ID shows up as \`NULL\`. This is super helpful when searching for clients who haven't made a purchase yet!

---

### 4. RIGHT JOIN: Keep All Right
A \`RIGHT JOIN\` is the mirror image of a left join. It returns **all** records from the right table, and matches from the left.

\`\`\`sql
SELECT Customers.CustomerName, Orders.OrderID, Orders.TotalAmount
FROM Customers
RIGHT JOIN Orders ON Customers.CustomerID = Orders.CustomerID;
\`\`\`

**The Result:**
| CustomerName | OrderID | TotalAmount |
| :--- | :--- | :--- |
| Priya | 101 | $150 |
| Priya | 102 | $80 |
| NULL | 103 | $210 |

---

### 5. FULL OUTER JOIN: Keep Everything
Returns all records when there is a match in either left or right table. Missing matches results in \`NULL\` values.

\`\`\`sql
SELECT Customers.CustomerName, Orders.OrderID
FROM Customers
FULL OUTER JOIN Orders ON Customers.CustomerID = Orders.CustomerID;
\`\`\`

---

### Quick Recall Map for Interviews:
- **INNER JOIN**: Only overlapping records.
- **LEFT JOIN**: Everything from the left, unmatched right tables go to \`NULL\`.
- **RIGHT JOIN**: Everything from the right, unmatched left tables go to \`NULL\`.
- **FULL JOIN**: Complete collection. Any missing attributes are padded with \`NULL\`.`
  },
  {
    id: 'powerbi-dashboard-tutorial',
    title: 'Power BI Dashboard Tutorial',
    category: 'Power BI',
    readTime: '10 min read',
    excerpt: 'Step-by-step guide to building your first interactive Power BI dashboard from scratch.',
    publishedDate: 'June 01, 2026',
    author: { name: 'Rajesh', avatar: 'RS' },
    isFeatured: true,
    image: 'https://media.licdn.com/dms/image/v2/D5622AQEnQNGPGa_HxQ/feedshare-shrink_1280/B56Z6Sh7QUG0AQ-/0/1780574827806?e=1782345600&v=beta&t=v8RDsz21bcgaQJOvnbHm1MTb5fMfFbUDsQQ5AgAbtso',
    content: `## From Flat Excel File to Interactive Masterpiece: A Power BI Blueprint

Are you tired of shipping static PDF reports to stakeholders who immediately reply asking "But what does this look like in just the India region?" 

Welcome to **Power BI**. Power BI empowers data analysts to build clean, responsive dashboards that let stakeholders click, hover, and drill down to get their own answers.

![Power BI Dashboard Infographic](https://media.licdn.com/dms/image/v2/D5622AQEnQNGPGa_HxQ/feedshare-shrink_1280/B56Z6Sh7QUG0AQ-/0/1780574827806?e=1782345600&v=beta&t=v8RDsz21bcgaQJOvnbHm1MTb5fMfFbUDsQQ5AgAbtso)

Here is the step-by-step pipeline I use to build business-ready dashboards.

---

### Step 1: Connecting and Extracting Data (Get Data)
Open Power BI Desktop, click **Get Data**, and select your source (SQL Server, Excel sheet, Web CSV, Sharepoint Folder, etc.). 

**Pro-Tip:** Always choose "Transform Data" rather than "Load". Doing this loads your data inside **Power Query** first, where you can inspect your profile column qualities, filter empty rows, and verify type safety.

---

### Step 2: Data Cleansing in Power Query
Perform the following basic operations to speed up calculation loads later:
- **Set Data Types**: Ensure numeric cells like quantity are set to Whole Numbers, prices to Currency, and dates to explicit Date formats.
- **Remove Errors**: Eliminate any rows harboring calculation errors.
- **Unpivot Columns**: If you receive a monthly forecast sheet with separate columns like \`Jan 2026\`, \`Feb 2026\`, select those columns and click **Unpivot Columns** to organize your date keys.

---

### Step 3: Setting Up the Star Schema (Data Modeling)
Once loaded, head to the **Model View** tab. Avoid making one massive single table if possible. Instead, structure your tables into a **Star Schema**:
1. **Fact Table**: This is your transactional table core (e.g. \`Fact_Sales\` detailing prices, quantites, dates, productIDs, customerIDs).
2. **Dimension Tables**: Peripheral metadata tables (e.g., \`Dim_Customers\`, \`Dim_Products\`, \`Dim_Regions\` containing textual details).

Draw links from Dimension ID columns into your Fact tables. The relationship should typically show a count relationship of **1-to-Many (\`1 : *\`)**, indicating one custom customer card is joined to potentially many corporate sales rows.

---

### Step 4: Writing Core DAX Measures
Never drag your raw numeric database columns directly into visual layouts. Instead, write custom **DAX Measures** which evaluate dynamically based on interactive page slicers:

#### 1. Calculate Total Revenue:
\`\`\`dax
Total Revenue = SUMX(Fact_Sales, Fact_Sales[UnitsSold] * Fact_Sales[UnitPrice])
\`\`\`

#### 2. Calculate Prior Year Revenue:
\`\`\`dax
Revenue LY = CALCULATE([Total Revenue], SAMEPERIODLASTYEAR(Dim_Calendar[Date]))
\`\`\`

---

### Step 5: Designing an Elegant Responsive Layout
Stakeholders evaluate your competency based on visual hierarchy. Implement these canvas rules:
- **Bento Grid Structure**: Align cards vertically and horizontally using consistent grid columns.
- **Top Bar KPI Blocks**: Place key aggregated metrics (Total Revenue, Margin%, Active Customers) at the very top.
- **Consistent Tones**: Use a maximum of 3 corporate colors that coordinate. (Avoid heavy color palettes that look busy!).
- **Filter Slicers Drawer**: Keep filters (Dates, Country, Teams) tucked neatly on a dedicated left sidebar pane.`
  },
  {
    id: 'excel-pivot-tables',
    title: 'Excel Pivot Tables Guide',
    category: 'Excel',
    readTime: '6 min read',
    excerpt: 'Master Excel Pivot Tables — from basic summaries to advanced grouping and calculated fields.',
    publishedDate: 'June 03, 2026',
    author: { name: 'Rajesh', avatar: 'RS' },
    isFeatured: true,
    image: 'https://media.licdn.com/dms/image/v2/D5622AQG4KWcF-goIlw/feedshare-shrink_1280/B56Z6Sh7PSJwAM-/0/1780574827745?e=1782345600&v=beta&t=rONjhzlorWGg_3743_wzxfTBIO6hhtt7iWCOJ_L1GYQ',
    content: `## Master Excel Pivot Tables: Stop Formatting, Start Analyzing

If you are still using manual formulas like \`SUMIFS\` and \`COUNTIFS\` to compile a summary table for your manager, you are doing too much heavy lifting. 

**Pivot Tables** are one of Excel's most powerful analytical features, letting you summarize hundreds of thousands of rows of transactional data with a couple of clicks and zero manual formulas.

![Excel Pivot Tables Infographic](https://media.licdn.com/dms/image/v2/D5622AQG4KWcF-goIlw/feedshare-shrink_1280/B56Z6Sh7PSJwAM-/0/1780574827745?e=1782345600&v=beta&t=rONjhzlorWGg_3743_wzxfTBIO6hhtt7iWCOJ_L1GYQ)

---

### 1. Preparation Rules: How to Organize Raw Data First
Before clicking "Insert Pivot Table", verify that your source data looks like a clean table:
- **Every column must have a unique header name**. No blank headers allowed!
- **Ensure no blank rows or columns** break your spreadsheet.
- **Format raw data as an Excel Table** (\`Ctrl + T\`). This is crucial because when you append new rows to your log, the Pivot Table will automatically expand its references—saving you from updating cell brackets!

---

### 2. The Four Drag-And-Drop Panels
Once created, Excel presents a structural interface on the right side:

1. **Rows**: Drag a field here (e.g. \`Region\`) to group rows by individual unique categorizations.
2. **Columns**: Drag a field here (e.g. \`Product Category\`) to spread attributes horizontally across columns for cross-tab analysis.
3. **Values**: Drag a numeric field here (e.g. \`Revenue\`). Excel defaults to summing these, but you can configure them to execute Counts, Averages, or Min/Max.
4. **Filters**: Add variables here to slice the active table by specific conditions (e.g. \`Sales Channels\`).

---

### 3. Pro-Tips: Advanced Grouping and Value Transformations

#### Grouping Dates (A Lifesaver!)
If your sheet contains daily transaction timestamps, Excel will generate a long list. You can clean this up instantly:
1. Right-click any date in your Pivot Table Rows.
2. Select **Group**.
3. Choose **Months** and **Years** to group your daily transactional timestamps into tidy regional blocks automatically!

#### Display Values as Percentage of Grand Total
Want to show market share calculations rather than raw dollar figures?
- Right-click any value cell inside your Pivot Table.
- Choose **Show Values As...** -> **% of Grand Total** or **% of Column Total**. Perfect for instant share breakdown reports!

#### Slicers
Add visual, interactive button filters to your worksheets:
1. Click inside your Pivot Table.
2. Head to the **PivotTable Analyze** menu.
3. Select **Insert Slicer** and pick columns like \`Status\`. Now, users can toggle dashboard worksheets with neat button actions.`
  },
  {
    id: 'powerbi-dax-functions',
    title: 'DAX Functions Explained',
    category: 'Power BI',
    readTime: '8 min read',
    excerpt: 'Understand the most important DAX functions including CALCULATE, SUMX, FILTER, and RELATED.',
    publishedDate: 'May 28, 2026',
    author: { name: 'Rajesh', avatar: 'RS' },
    isFeatured: true,
    image: 'https://media.licdn.com/dms/image/v2/D5622AQE_RXpjBj8edQ/feedshare-shrink_1280/B56Z6Sh7gEGoAM-/0/1780574828817?e=1782345600&v=beta&t=s3P3TB1gjBeUt4yGknom65SLLOO2V3MMJQ3cozOydiQ',
    content: `## The Secret to Power BI Mastery: 4 Crucial DAX Functions

Many data analysts start using Power BI thinking **DAX** is just like Excel formulas. Then, they write their first calculation and get a syntax error or a completely wrong number. 

DAX (Data Analysis Expressions) uses **filter context** to make evaluations. To unlock advanced forecasting, you must master these four key expressions:

![DAX Functions Infographic](https://media.licdn.com/dms/image/v2/D5622AQE_RXpjBj8edQ/feedshare-shrink_1280/B56Z6Sh7gEGoAM-/0/1780574828817?e=1782345600&v=beta&t=s3P3TB1gjBeUt4yGknom65SLLOO2V3MMJQ3cozOydiQ)

---

### 1. CALCULATE: The King of Context Modification
\`CALCULATE\` is the single most important function in DAX. It evaluates a given measure inside a modified filter context. 

#### Syntax:
\`\`\`dax
= CALCULATE( <Expression>, <Filter_1>, <Filter_2>, ... )
\`\`\`

#### Real-world example:
Assume you have a general \`[Total Revenue]\` measure. If you want to build a card showing ONLY revenues printed in the Delhi branch:
\`\`\`dax
Delhi Revenue = CALCULATE( [Total Revenue], Dim_Regions[City] = "Delhi" )
\`\`\`
Excel filters the \`Dim_Regions\` columns for "Delhi" first, then applies the standard sum math.

---

### 2. SUMX: Empowering Iterate Row Math
Standard functions like \`SUM\` simply aggregate a column. But what if you have a Sales table without pre-calculated revenue columns? You have \`[Units]\` and \`[UnitPrice]\` as separate attributes. If you sum all units and multiply by sum price, your math will be completely wrong!

This is where the iterator \`SUMX\` shines. It walks through your table **row-by-row**, calculates the math for each line, and then aggregates the final result.

#### Example:
\`\`\`dax
Dynamic Sales Revenue = SUMX( Fact_Sales, Fact_Sales[Units] * Fact_Sales[UnitPrice] )
\`\`\`

---

### 3. FILTER: Overcoming Standard Constraints
By default, \`CALCULATE\` only handles simple comparison filters (e.g. \`Value = 100\`). But if you want to calculate metrics using complex logic, standard syntax fails. You must pass a virtual table filtered with \`FILTER\`.

#### Example:
Suppose we want to trace Sales occurring *only* on deals larger than the city branch's averages:
\`\`\`dax
High Ticket Revenue = 
CALCULATE(
    [Total Revenue],
    FILTER( Fact_Sales, Fact_Sales[Amount] > 10000 )
)
\`\`\`

---

### 4. RELATED: Pulling Attributes across Joined Links
In SQL, you write a JOIN statement. In DAX, as long as a relationship connects your Fact and Dimension tables in the Star Schema model, you can pull parent metadata down to the child rows using \`RELATED\`.

#### Example (written as a calculated column on the Sales Table):
\`\`\`dax
Derived Sales Commission = Fact_Sales[Amount] * RELATED( Dim_Agents[CommissionRate] )
\`\`\`
This references the agent's commission percentage based on who sold the deal, matching records across active relationships.`
  },
  {
    id: 'excel-shortcuts-analysts',
    title: 'Excel Shortcuts Every Analyst Must Know',
    category: 'Excel',
    readTime: '4 min read',
    excerpt: 'Boost your daily speed by 50% with these handpicked shortcuts for Excel modeling and cleaning.',
    publishedDate: 'April 15, 2026',
    author: { name: 'Rajesh', avatar: 'RS' },
    isFeatured: true,
    image: 'https://media.licdn.com/dms/image/v2/D5622AQGbeZvg3TLjOg/feedshare-shrink_1280/B56Z6Sh7THJoAM-/0/1780574828007?e=1782345600&v=beta&t=pkmS0oG9A2ZsQmBjBUKJCoPQhyqWbuWMvvmqZpkLE7A',
    content: `## Ditch the Mouse: Essential Keyboard Shortcuts for Data Cleaners

If you are a Data Analyst still clicking around Excel's ribbons to copy formulas or filter columns, you are losing valuable hours every week. High-velocity corporate analysts rarely touch their mouse. 

Here are the specific, tested shortcuts that I use every single day to clean datasets and build financial projections in seconds.

![Excel Shortcuts Infographic](https://media.licdn.com/dms/image/v2/D5622AQGbeZvg3TLjOg/feedshare-shrink_1280/B56Z6Sh7THJoAM-/0/1780574828007?e=1782345600&v=beta&t=pkmS0oG9A2ZsQmBjBUKJCoPQhyqWbuWMvvmqZpkLE7A)

---

### 1. Navigating and Selecting Data Fast
- \`Ctrl + A\`: Select entire contiguous table region.
- \`Ctrl + Arrow Keys\`: Jump instantly to the first, last, left, or right cell of continuous data.
- \`Ctrl + Shift + Arrow Keys\`: Highlight all cells from your cursor to the edge of the dataset. Perfect for selecting massive columns!
- \`Shift + Space\`: Highlight the entire current row.
- \`Ctrl + Space\`: Highlight the entire current column.

---

### 2. Quick-Cleaning and Transformation Action
- \`Alt + H -> A -> C\`: Center text cells.
- \`Alt + A -> M\`: Trigger "Remove Duplicates" modal on highlighted rows instantly.
- \`Alt + E -> S -> V\`: Paste Special as Values (essential to eliminate trailing formulas and locked paths).
- \`Ctrl + T\`: Format highlighted dataset ranges as an official Excel Table (enabling dynamic updates for lookup columns!).

---

### 3. Filtering and Formula Shortcuts
- \`Ctrl + Shift + L\`: Toggle Excel's filter arrows on and off instantly.
- \`Alt + = \`: Auto-sum. Excel inserts the sum formula guessing active contiguous cells.
- \`F4\` (while editing a formula): Toggle between Absolute (\`$A$1\`), Row Relative (\`A$1\`), or Column Relative (\`$A1\`) formats. Essential to prevent broken charts when drag-stretching metrics!`
  },
  {
    id: 'sql-window-functions',
    title: 'A Complete Guide to SQL Window Functions',
    category: 'SQL',
    readTime: '9 min read',
    excerpt: 'Master advanced analytical functions like ROW_NUMBER, RANK, DENSE_RANK, and SUM OVER.',
    publishedDate: 'April 22, 2026',
    author: { name: 'Rajesh', avatar: 'RS' },
    isFeatured: true,
    image: 'https://media.licdn.com/dms/image/v2/D5622AQHFZmKWc49p7w/feedshare-shrink_1280/B56Z6Sh6VlI8AY-/0/1780574824084?e=1782345600&v=beta&t=gVGKf79yDc2L0zzzQc1Ez7FjZdlAAiHC7BUmWsasPXY',
    content: `## Beyond GROUP BY: Writing Complex Analytics with SQL Window Functions
 
Have you ever struggled to calculate a running total or a moving average using basic SQL aggregate functions? 
 
Standard SQL aggregates group multiple rows into a single summary output. If you write a \`GROUP BY City\`, you get one row for Delhi, one row for Mumbai, losing the individual transactional records.
 
**Window Functions** bypass this. They execute aggregations across a defined partition of rows while still preserving individual, line-by-line detailed logs on your output screen.
 
![SQL Window Functions Infographic](https://media.licdn.com/dms/image/v2/D5622AQHFZmKWc49p7w/feedshare-shrink_1280/B56Z6Sh6VlI8AY-/0/1780574824084?e=1782345600&v=beta&t=gVGKf79yDc2L0zzzQc1Ez7FjZdlAAiHC7BUmWsasPXY)
 
---

### 1. The Anatomy of a Window Function
A typical window expression looks like this:
\`\`\`sql
SELECT 
    EmployeeID, Department, Salary,
    SUM(Salary) OVER(PARTITION BY Department ORDER BY Salary DESC) as RunningSalary
FROM Employees;
\`\`\`

The \`OVER()\` clause signals that SQL is running a window function over a virtual set.
- **\`PARTITION BY\`**: Sets boundary lanes like department. Math resets when a new lane begins.
- **\`ORDER BY\`**: Dictates step-by-step sorting order to evaluate cumulative operations.

---

### 2. ROW_NUMBER vs RANK vs DENSE_RANK
When building leaderboards, these three functions behave differently.

Imagine three salespeople tied for 2nd place with exactly $10,000 in sales:

| Name | Performance | ROW_NUMBER() | RANK() | DENSE_RANK() |
| :--- | :--- | :---: | :---: | :---: |
| Amit | $15,000 | 1 | 1 | 1 |
| Priya | $10,000 | 2 | 2 | 2 |
| Rahul | $10,000 | 3 | 2 | 2 |
| Sunny | $8,000 | 4 | 4 | 3 |

*Explanation:*
- **\`ROW_NUMBER\`** assigns strict, sequential integers. No ties permitted.
- **\`RANK\`** shares ties, but skips count steps (e.g. jumps from 2 to 4).
- **\`DENSE_RANK\`** shares ties, but maintains contiguous sequential numbering (e.g. next item is rank 3).

---

### 3. Calculating Running Totals
Let's look at trace ledger summaries:
\`\`\`sql
SELECT TransactionDate, Amount,
       SUM(Amount) OVER (ORDER BY TransactionDate) AS CumulativeLedger
FROM Fact_Sales;
\`\`\`
This lets managers track daily cash flow changes side-by-side with transactions.`
  },
  {
    id: 'python-for-data-analysts',
    title: 'Python for Data Analysts: A Gentle Intro',
    category: 'Python',
    readTime: '6 min read',
    excerpt: 'Learn why Python is crucial for analysts and how to move from simple Excel formulas to pandas code.',
    publishedDate: 'March 05, 2026',
    author: { name: 'Rajesh', avatar: 'RS' },
    isFeatured: true,
    image: 'https://media.licdn.com/dms/image/v2/D5622AQHdQ6sTocXlDg/feedshare-shrink_1280/B56Z6Sh7ELJQAM-/0/1780574827162?e=1782345600&v=beta&t=7qD0ynpMoUCUQAg7TTJ1o54wsdpmqFZK0IpzlppbtqQ',
    content: `## Bridging the Gap: Moving Your Analytics Workloads from Excel to Python

Excel is wonderful when executing fast audits on a couple of thousand rows of records. But when corporate operations scale to millions of lines, Excel freezes, lags, and eventually crashes.

This is why top-tier Data Analysts learn **Python**. 

By adopting Python, you don't just solve file scale issues; you gain access to powerful open-source libraries for cleaning datasets, executing statistically robust model regressions, and automating boring, repetitive reporting tasks.

![Python Infographic](https://media.licdn.com/dms/image/v2/D5622AQHdQ6sTocXlDg/feedshare-shrink_1280/B56Z6Sh7ELJQAM-/0/1780574827162?e=1782345600&v=beta&t=7qD0ynpMoUCUQAg7TTJ1o54wsdpmqFZK0IpzlppbtqQ)

---

### 1. Setting Up Your Workspace: Anaconda and Jupyter
Don't worry about complex server setup. The easiest way for a data analyst to start with Python is by installing **Anaconda**, which bundles Python with **Jupyter Notebooks**.

Jupyter allows you to build data scripts block-by-block, running code cells and viewing your charts in real-time, matching Excel's interactive feedback loops.

---

### 2. The Excel-to-Pandas Translation Directory
The **Pandas** library is an analyst's primary tool. Think of a Pandas "DataFrame" as an Excel Worksheet. 

Let's look at common operations:

#### Importing a File:
- **Excel**: File -> Open -> Select file.
- **Python**:
  \`\`\`python
  import pandas as pd
  df = pd.read_csv('sales_dataset.csv')
  \`\`\`

#### Filtering Rows:
- **Excel**: Turn on Filter column drop-downs -> Select "Delhi".
- **Python**:
  \`\`\`python
  delhi_sales = df[df['City'] == 'Delhi']
  \`\`\`

#### Creating a New Column:
- **Excel**: Type \`=A2 * B2\` in Column C and drag-stretch down.
- **Python**:
  \`\`\`python
  df['Total_Revenue'] = df['Quantity'] * df['UnitPrice']
  \`\`\`

---

### 3. Benefits Beyond Calculations: Automation
Once your Jupyter notebook runs successfully, you can run it on new logs every Monday with a single click. No more copying, pasting, and manually formatting sheets—Python handles everything from loading files to emailing your findings to managers automatically.`
  },
  {
    id: 'portfolio-guidance',
    title: 'How to Build a Killer Data Portfolio',
    category: 'Career Guidance',
    readTime: '7 min read',
    excerpt: 'Avoid typical mistakes and build a portfolio that catches recruiters\' eyes and proves your analytics talent.',
    publishedDate: 'February 18, 2026',
    author: { name: 'Rajesh', avatar: 'RS' },
    isFeatured: true,
    image: 'https://media.licdn.com/dms/image/v2/D5622AQFAVs7Qf5WOMw/feedshare-shrink_1280/B56Z6Sh76OG0AM-/0/1780574830497?e=1782345600&v=beta&t=4oyvMVl3jfKYGSLI8smw3VRAYVOUCvJuI2_qS4mkeio',
    content: `## Get Hired: A Data Analyst's Guide to Standing Out in a Crowded Market

The job market for junior data analysts is highly competitive. Hundreds of applicants submit identical resume documents filled with standard skills blocks like: *SQL, Excel, Python, Power BI*.

Recruiters don't trust bullet points on a page anymore. They want **proof**. 

To stand out, you must build a portfolio that showcases how you tackle messy databases, extract deep business trends, and communicate findings to busy corporate stakeholders.

![Portfolio Infographic](https://media.licdn.com/dms/image/v2/D5622AQFAVs7Qf5WOMw/feedshare-shrink_1280/B56Z6Sh76OG0AM-/0/1780574830497?e=1782345600&v=beta&t=4oyvMVl3jfKYGSLI8smw3VRAYVOUCvJuI2_qS4mkeio)

---

### 1. Common Pitfalls to Avoid: Ditch the Titanic Dataset
Most junior portfolios look identical. A recruiter opens a portfolio and sees:
- The Titanic Survival Dataset (Machine Learning)
- The Iris Flower Dataset (Clustering)
- Simple SQL Joins from a homework problem

*Why is this bad?* Because these datasets are perfectly cleaned and heavily processed. They teach recruiters nothing about your capacity to handle dirty, mismatched real-world company files.

---

### 2. Building Real Projects: The Three-Project Rule
A killer portfolio doesn't need twenty projects. You need **three high-quality, end-to-end case-studies** that display different specialties:

#### Project 1: SQL Data Wrangling and Aggregation
Find an open primary dataset (like public city transit metrics, air quality logs, or e-commerce reviews) that requires extensive cleansing. Document your process:
- How you dealt with missing values.
- How you resolved foreign keys.
- Write complex queries using window functions to isolate high-variance trends.

#### Project 2: Interactive BI Dashboard (Power BI / Tableau)
Deliver an interactive corporate solution. Include:
- A clear visual layout mapping out business KPIs.
- Interactive slicers for management filter operations.
- Dynamic tooltips and custom metrics that illustrate business insights.

#### Project 3: A Predictive Python Data Study
Use pandas to scrape, clean, and model data. Build charts using seaborn or matplotlib showing actionable recommendations for a business problem.

---

### 3. How to Present Projects for Recruiter Eyes
Recruiters do not have the patience to read 300 lines of raw code. Use the **STAR Framework** for each case study in your portfolio:
1. **S**ituation: What company domain is this, and what was the challenge?
2. **T**ask: What analytical goals did you set (e.g. reduce cost, optimize slots)?
3. **A**ction: What technical steps did you execute (SQL filters, Pandas cleanup)?
4. **R**esult: What business outcome was achieved (e.g. "recovered 12% lost profit")?`
  },
  {
    id: 'power-query-complete-guide',
    title: 'Power Query Complete Guide',
    category: 'Power BI',
    readTime: '18 min read',
    publishedDate: 'June 5, 2026',
    isFeatured: true,
    author: { name: 'Rajesh', avatar: 'RS' },
    image: 'https://media.licdn.com/dms/image/v2/D5622AQHwaAxFgmotDw/feedshare-shrink_1280/B56Z6Sh8AhJoAQ-/0/1780574830936?e=1782345600&v=beta&t=AsJ_I2-PG6jfsuiwL1etxIAaoAy4lkgc6fYkDi1RR9o',
    excerpt: 'The ultimate Power Query guide for data analysts — learn how to connect to any data source, clean data, stack tables, and set up auto-refreshes.',
    content: `Power Query is the single most important skill gap between beginner and intermediate data analysts. Every analyst knows Excel formulas and basic charts — but the ones who get hired and promoted fast are the ones who can take raw, messy, inconsistent data and transform it into clean analysis-ready tables in minutes. That is exactly what Power Query does.

In this complete guide you will learn everything about Power Query from scratch — from connecting your first data source all the way to writing M language and scheduling automatic refreshes in Power BI Service.

---

### 1. What is Power Query and Why Should You Care?

![Power Query Infographic](https://media.licdn.com/dms/image/v2/D5622AQHwaAxFgmotDw/feedshare-shrink_1280/B56Z6Sh8AhJoAQ-/0/1780574830936?e=1782345600&v=beta&t=AsJ_I2-PG6jfsuiwL1etxIAaoAy4lkgc6fYkDi1RR9o)

Power Query is a data transformation and connection engine built directly into Microsoft Excel and Power BI Desktop. It records every step you make and lets you re-run it in seconds with a single click.`
  },
  {
    id: 'resume-tips-data-analysts',
    title: 'Resume Tips for Data Analysts in 2026',
    category: 'Career Guidance',
    readTime: '15 min read',
    publishedDate: 'June 5, 2026',
    isFeatured: true,
    author: { name: 'Rajesh', avatar: 'RS' },
    image: 'https://media.licdn.com/dms/image/v2/D5622AQFzCkxJx0Zqig/feedshare-shrink_1280/B56Z6Sh8ZzJUAM-/0/1780574832513?e=1782345600&v=beta&t=7K7NuFMCUJQD6ozHKmg_gFVhofxPu9VeZMkIlNOFoKI',
    excerpt: 'A complete guide to building a data analyst resume that gets you shortlisted — cover structure, skills section, and projects.',
    content: `Getting your first data analyst job or leveling up to a senior role comes down to one thing before any interview — your resume. Recruiters spend an average of six to eight seconds scanning a resume before deciding to read further or move on.

![Resume Tips Infographic](https://media.licdn.com/dms/image/v2/D5622AQFzCkxJx0Zqig/feedshare-shrink_1280/B56Z6Sh8ZzJUAM-/0/1780574832513?e=1782345600&v=beta&t=7K7NuFMCUJQD6ozHKmg_gFVhofxPu9VeZMkIlNOFoKI)

Make sure every single bullet point shows **measurable business outcomes**, rather than repeating standard descriptions.`
  },
  {
    id: 'star-schema-power-bi-explained',
    title: 'Star Schema in Power BI Explained',
    category: 'Power BI',
    readTime: '16 min read',
    publishedDate: 'June 5, 2026',
    isFeatured: true,
    author: { name: 'Rajesh', avatar: 'RS' },
    image: 'https://media.licdn.com/dms/image/v2/D5622AQE8YO3VZG3l8w/feedshare-shrink_1280/B56Z6Sh8bAJUAM-/0/1780574832601?e=1782345600&v=beta&t=LMPZedgqtJ33hLSEbrweH-WMboD179vQFj42Otjp6r0',
    excerpt: 'Learn why Star Schema is the foundation of every high-performance Power BI report.',
    content: `If your Power BI reports are slow or your DAX measures are giving wrong results, the issue is almost certainly your schema design.

![Star Schema Infographic](https://media.licdn.com/dms/image/v2/D5622AQE8YO3VZG3l8w/feedshare-shrink_1280/B56Z6Sh8bAJUAM-/0/1780574832601?e=1782345600&v=beta&t=LMPZedgqtJ33hLSEbrweH-WMboD179vQFj42Otjp6r0)

Always structure your datasets with logical **fact tables** at the center connected to descriptive **dimension tables** on the sides.`
  },
  {
    id: 'ctes-in-sql-common-table-expressions',
    title: 'CTEs in SQL — Common Table Expressions',
    category: 'SQL',
    readTime: '14 min read',
    publishedDate: 'June 5, 2026',
    isFeatured: true,
    author: { name: 'Rajesh', avatar: 'RS' },
    image: 'https://media.licdn.com/dms/image/v2/D5622AQEl3JamPoQrhQ/feedshare-shrink_1280/B56Z6Sh5jVIQAM-/0/1780574820871?e=1782345600&v=beta&t=8JpE1a5tx-9g1xebg480CaqSHPYHwo7Zi6SDlG0Fk2s',
    excerpt: 'Master SQL CTEs from scratch — learn how Common Table Expressions work and when to use them.',
    content: `Common Table Expressions (CTEs) are temporary named result sets that make nested queries look like plain English.

![CTEs in SQL Infographic](https://media.licdn.com/dms/image/v2/D5622AQEl3JamPoQrhQ/feedshare-shrink_1280/B56Z6Sh5jVIQAM-/0/1780574820871?e=1782345600&v=beta&t=8JpE1a5tx-9g1xebg480CaqSHPYHwo7Zi6SDlG0Fk2s)

Use CTEs whenever queries require multiple joins or multi-level group filters.`
  },
  {
    id: 'data-cleaning-python-pandas',
    title: 'Data Cleaning in Python with Pandas',
    category: 'Python',
    readTime: '16 min read',
    publishedDate: 'June 5, 2026',
    isFeatured: false,
    author: { name: 'Rajesh', avatar: 'RS' },
    image: 'https://media.licdn.com/dms/image/v2/D5622AQFgG8m4C10ITg/feedshare-shrink_1280/B56Z6Sh8FnJwAM-/0/1780574831231?e=1782345600&v=beta&t=8b9I03XceWJnQt0SDKTys1dh04hy74hD3AHJbo7d2JM',
    excerpt: 'Master data cleaning in Python using Pandas — handle missing values, fix data types, and remove duplicates.',
    content: `Eighty percent of any data analyst's work is simply cleaning messy data. 

![Data Cleaning in Python Infographic](https://media.licdn.com/dms/image/v2/D5622AQFgG8m4C10ITg/feedshare-shrink_1280/B56Z6Sh8FnJwAM-/0/1780574831231?e=1782345600&v=beta&t=8b9I03XceWJnQt0SDKTys1dh04hy74hD3AHJbo7d2JM)

We use Pandas vectorized operations to drop null records and standardise key columns efficiently.`
  },
  {
    id: 'group-by-vs-partition-by-sql',
    title: 'GROUP BY vs PARTITION BY in SQL',
    category: 'SQL',
    readTime: '14 min read',
    publishedDate: 'June 5, 2026',
    isFeatured: false,
    author: { name: 'Rajesh', avatar: 'RS' },
    image: 'https://media.licdn.com/dms/image/v2/D5622AQHZ7_kndpXWFw/feedshare-shrink_1280/B56Z6Sh6XTHEAQ-/0/1780574824191?e=1782345600&v=beta&t=QJS6cG7QfLteAb_opphVPuIHoXdgbjWj9wA-8VqbGfA',
    excerpt: 'Understand the exact difference between GROUP BY and PARTITION BY in SQL.',
    content: `GROUP BY collapses rows; PARTITION BY keeps rows intact. 

![GROUP BY vs PARTITION BY Infographic](https://media.licdn.com/dms/image/v2/D5622AQHZ7_kndpXWFw/feedshare-shrink_1280/B56Z6Sh6XTHEAQ-/0/1780574824191?e=1782345600&v=beta&t=QJS6cG7QfLteAb_opphVPuIHoXdgbjWj9wA-8VqbGfA)

We use PARTITION BY inside window functions to calculate ranks and cumulative cash flow matrices.`
  },
  {
    id: 'if-nested-if-functions-excel',
    title: 'IF and Nested IF Functions in Excel',
    category: 'Excel',
    readTime: '13 min read',
    publishedDate: 'June 5, 2026',
    isFeatured: false,
    author: { name: 'Rajesh', avatar: 'RS' },
    image: 'https://media.licdn.com/dms/image/v2/D5622AQFEAuNwh0gagw/feedshare-shrink_1280/B56Z6Sh6VfHIAM-/0/1780574824025?e=1782345600&v=beta&t=8DTspGHpCAWe3lrq3zgjW7z-MEu-WzUcQl4V_FTL6Ho',
    excerpt: 'Master Excel IF and Nested IF functions from scratch — learn syntax and alternatives.',
    content: `The logical IF statement is the absolute gateway to data modeling in Excel.

![IF and Nested IF Functions Infographic](https://media.licdn.com/dms/image/v2/D5622AQFEAuNwh0gagw/feedshare-shrink_1280/B56Z6Sh6VfHIAM-/0/1780574824025?e=1782345600&v=beta&t=8DTspGHpCAWe3lrq3zgjW7z-MEu-WzUcQl4V_FTL6Ho)

Always prefer IFS or SWITCH for any multi-tier commission calculations to keep worksheets readable.`
  },
  {
    id: 'pandas-basics-data-analysis',
    title: 'Pandas Basics for Data Analysis',
    category: 'Python',
    readTime: '15 min read',
    publishedDate: 'June 5, 2026',
    isFeatured: false,
    author: { name: 'Rajesh', avatar: 'RS' },
    image: 'https://media.licdn.com/dms/image/v2/D5622AQGQBtB-iycOJg/feedshare-shrink_1280/B56Z6Sh7btGgAQ-/0/1780574828647?e=1782345600&v=beta&t=PO5yYvG2-oDZaowUAF9AuuO_PiyDAbEmcNcC7WOfIoo',
    excerpt: 'Learn Pandas from scratch for data analysis — DataFrames, Series, filtering, and groupby.',
    content: `Pandas is the core workspace of any Python data developer.

![Pandas Basics Infographic](https://media.licdn.com/dms/image/v2/D5622AQGQBtB-iycOJg/feedshare-shrink_1280/B56Z6Sh7btGgAQ-/0/1780574828647?e=1782345600&v=beta&t=PO5yYvG2-oDZaowUAF9AuuO_PiyDAbEmcNcC7WOfIoo)

Use head and dtypes commands first to audit your general dataset boundaries and layout safely.`
  },
  {
    id: 'clustered-vs-non-clustered-index',
    title: 'Clustered Index क्या होता है? (Hindi)',
    category: 'SQL',
    readTime: '6 min read',
    excerpt: 'SQL में Clustered और Non-Clustered Indexes के बीच अंतर, उनके काम करने का तरीका और SQL interview से जुड़े महत्वपूर्ण प्रश्न हिन्दी और English में सीखें.',
    publishedDate: 'June 17, 2026',
    author: { name: 'Rajesh', avatar: 'RS' },
    isFeatured: true,
    content: `## Clustered Index क्या होता है? (Hindi)

## Clustered Index क्या है?

**Clustered Index** वह index होता है जिसमें table का actual data physically उसी index के अनुसार sorted और stored होता है।

जैसे एक डिक्शनरी (Dictionary) में वर्ड्स (Words) alphabetically organized होते हैं (A, B, C, D...). table में केवल **एक ही (1) Clustered Index** हो सकता है।

## Non-Clustered Index क्या है?

**Non-Clustered Index** में actual data physically sorted नहीं होता है, बल्कि pointers index structure के रूप में logical mappings प्रदान करते हैं। यह एक पुस्तक के index पेज की तरह कार्य करता है।`
  }
];
