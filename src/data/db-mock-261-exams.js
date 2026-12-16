// 457 câu: 9 đề luyện thi cuối kì HK261 môn Cơ sở dữ liệu (CO2013) – Đề 1–6 đúng ma trận đề HK261 (50 câu), Đề 7–9 bổ sung (52/52/53 câu)
// Mỗi câu: exam, no, chapter (1–7), lo, question, code?, image?, options[4] (đúng thứ tự trong PDF), answer, explanation, distractors? ({{k}} = phương án gốc k) hoặc notes[4]?
const dbMockExams = [
  {
    "id": "E1-Q1",
    "exam": 1,
    "no": 1,
    "chapter": "1",
    "lo": "L.O.1.1",
    "question": "What is the most fundamental difference between the Database Approach and the traditional File-based Approach?",
    "options": [
      "A DBMS is self-describing: it stores structure and integrity constraints in the System Catalog (meta-data), which isolates programs from data.",
      "A DBMS always keeps all data directly in RAM to speed up access.",
      "A DBMS completely eliminates the use of indexes in order to save disk space.",
      "Traditional file systems support concurrency control and automatic crash recovery better than a DBMS."
    ],
    "answer": "A",
    "explanation": "The defining characteristic of a database is its self-describing nature: table structures, data types and constraints are all stored centrally in the System Catalog (Data Dictionary, i.e. meta-data). This is what gives program–data independence.",
    "distractors": "{{1}} is wrong because the database resides on secondary storage and only the needed blocks are loaded into RAM through the Buffer Manager. {{2}} is wrong because a DBMS makes heavy use of indexes to optimise access. {{3}} is wrong because traditional file systems have no automatic concurrency control or recovery mechanism."
  },
  {
    "id": "E1-Q2",
    "exam": 1,
    "no": 2,
    "chapter": "1",
    "lo": "L.O.1.1",
    "question": "Which group of users in a database environment is the largest, spending its working day executing pre-programmed (canned) transactions through predefined interfaces without needing to know SQL?",
    "options": [
      "Parametric / Naive End Users",
      "Casual End Users",
      "Sophisticated Users / Analysts",
      "Standalone Users"
    ],
    "answer": "A",
    "explanation": "Parametric / Naive End Users form the largest group (cashiers, bank tellers, ticketing clerks, ...). They only work through predefined interfaces that run canned transactions.",
    "distractors": "{{1}} (Casual users) access the database only occasionally and write short SQL queries themselves. {{2}} (Sophisticated users) are engineers and scientists who write their own complex queries. {{3}} (Standalone users) use packaged personal software."
  },
  {
    "id": "E1-Q3",
    "exam": 1,
    "no": 3,
    "chapter": "1",
    "lo": "L.O.1.1",
    "question": "In which of the following situations is a general-purpose DBMS NOT appropriate and likely to cause wasteful overhead?",
    "options": [
      "A small embedded application on hardware with very limited memory, with static data that rarely changes and strict real-time requirements.",
      "An e-commerce system with millions of users browsing and ordering concurrently.",
      "A banking system that requires strict data integrity and multi-user transaction control.",
      "A hospital management system in which many departments need to access and share different views."
    ],
    "answer": "A",
    "explanation": "Textbook section 1.8 states that a DBMS should NOT be used for simple applications with static data, embedded devices with very limited hardware, or hard real-time applications where DBMS overhead could cause delays.",
    "distractors": "{{1}}, {{2}} and {{3}} are all online, multi-user systems with high demands on data integrity and concurrency control – exactly the environments where a DBMS is required."
  },
  {
    "id": "E1-Q4",
    "exam": 1,
    "no": 4,
    "chapter": "1",
    "lo": "L.O.1.3",
    "question": "In the three-schema ANSI/SPARC architecture, Logical Data Independence means:",
    "options": [
      "The ability to change the physical storage structure or indexes in the Internal Schema without changing the Conceptual Schema.",
      "The ability to switch between different DBMSs (e.g. from Oracle to MySQL) without rewriting application source code.",
      "The ability to change client-side programming-language source code without affecting the base tables.",
      "The ability to change the Conceptual Schema without changing the External Schemas and existing application programs."
    ],
    "answer": "D",
    "explanation": "Logical Data Independence is the ability to change the Conceptual Schema without changing the External Schemas or application programs (only the external/conceptual mapping needs to be adjusted).",
    "distractors": "{{0}} is the definition of Physical Data Independence. {{1}} describes portability. {{2}} is independence at the client application layer."
  },
  {
    "id": "E1-Q5",
    "exam": 1,
    "no": 5,
    "chapter": "1",
    "lo": "L.O.1.3",
    "question": "Which statement correctly distinguishes a Procedural DML from a Non-procedural (Declarative) DML?",
    "options": [
      "A non-procedural DML requires the user to specify both what data to retrieve and the algorithm for scanning each record.",
      "A non-procedural DML (such as standard SQL) lets the user specify only what data is wanted; the DBMS query optimiser automatically determines the optimal access path.",
      "A procedural DML always operates on a whole set of tuples at once (set-at-a-time).",
      "SQL is a purely procedural DML that processes one record at a time."
    ],
    "answer": "B",
    "explanation": "A declarative (non-procedural) DML lets the user state the desired result without specifying an algorithm or access path; the Query Optimizer finds the best strategy. Standard SQL is a non-procedural, set-at-a-time language.",
    "distractors": "{{0}} is the definition of a procedural (record-at-a-time) DML. {{2}} is wrong because a procedural DML processes individual records. {{3}} is wrong because standard SQL is non-procedural."
  },
  {
    "id": "E1-Q6",
    "exam": 1,
    "no": 6,
    "chapter": "2",
    "lo": "L.O.1.2",
    "question": "In the standard Chen ER model, the attribute 'Tuoi' (Age) is computed automatically from the attribute 'NgaySinh' (Date of birth), and the attribute 'DiaChi' (Address) consists of the components (SoNha, Duong, Quan, ThanhPho). What kinds of attributes are they, respectively?",
    "options": [
      "Simple attribute and Multivalued attribute.",
      "Stored attribute and Complex attribute.",
      "Key attribute and Single-valued attribute.",
      "Derived attribute and Composite attribute."
    ],
    "answer": "D",
    "explanation": "Age is deduced from Date of birth, so it is a Derived attribute (drawn as a dashed oval). Address consists of several smaller hierarchical components, so it is a Composite attribute.",
    "distractors": "{{0}}, {{1}} and {{2}} all use names that do not match the standard definitions in Peter Chen's ER model."
  },
  {
    "id": "E1-Q7",
    "exam": 1,
    "no": 7,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "Refer to FIGURE 1. Which attribute is MULTIVALUED, i.e. one KHACHHANG entity may hold a set of several values for it?",
    "image": "/images/csdl/E1F1.png",
    "imageCaption": "Figure 1 – Order Management ERD",
    "options": [
      "SoLuong, attached to the relationship Gom.",
      "MaKH, whose name is underlined.",
      "TongTien, drawn as a dashed ellipse.",
      "DienThoai, drawn as a double ellipse."
    ],
    "answer": "D",
    "explanation": "In Chen notation a double ellipse denotes a multivalued attribute: a customer may have zero, one or several phone numbers. Such an attribute later needs a relation of its own (mapping Step 6).",
    "notes": [
      "SoLuong is a single-valued attribute of the M:N relationship Gom.",
      "An underlined name marks a key attribute, which is single-valued and unique.",
      "A dashed ellipse marks a derived attribute (computed, not stored).",
      null
    ]
  },
  {
    "id": "E1-Q8",
    "exam": 1,
    "no": 8,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "Based on FIGURE 1, analyse the relationship 'Dat' between KHACHHANG and DONHANG. What are the cardinality ratio and the participation constraint of DONHANG in this relationship?",
    "image": "/images/csdl/E1F1.png",
    "imageCaption": "Figure 1 – Order Management ERD",
    "options": [
      "Cardinality ratio 1:1 and partial participation.",
      "Cardinality ratio 1:N and total participation with (min, max) = (1, 1).",
      "Cardinality ratio M:N and total participation with (min, max) = (1, N).",
      "Cardinality ratio 1:N and partial participation with (min, max) = (0, N)."
    ],
    "answer": "B",
    "explanation": "From Figure 1: the ratio label N and the pair (1, 1) are written next to DONHANG on the Dat line. A (min, max) pair is read for the entity it is written beside: every order takes part in exactly one Dat instance, i.e. belongs to exactly one customer (min = 1 means total participation, drawn as a double line). The (0, N) beside KHACHHANG says a customer may place zero or many orders.",
    "distractors": "{{0}}, {{2}} and {{3}} get the 1:N cardinality ratio wrong or confuse partial and total participation."
  },
  {
    "id": "E1-Q9",
    "exam": 1,
    "no": 9,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "Based on FIGURE 1, the relationship 'Gom' between DONHANG and MATHANG has cardinality ratio M:N and carries the attribute 'SoLuong'. Which statement about 'SoLuong' is TRUE?",
    "image": "/images/csdl/E1F1.png",
    "imageCaption": "Figure 1 – Order Management ERD",
    "options": [
      "'SoLuong' can be moved to become an attribute of the entity DONHANG without changing the semantics.",
      "'SoLuong' can be moved to become an attribute of the entity MATHANG.",
      "'SoLuong' is a key attribute of the relationship 'Gom'.",
      "'SoLuong' must remain attached to the relationship 'Gom', because a quantity is only meaningful when a specific item within a specific order is identified."
    ],
    "answer": "D",
    "explanation": "'SoLuong' in the M:N relationship 'Gom' is a relationship attribute. An item may have a different quantity in different orders, so it cannot be assigned to DONHANG or MATHANG alone; it must be tied to the pair (MaDH, MaMH).",
    "distractors": "{{0}} and {{1}} are semantically wrong because they lose the dependence on the pair of entities. {{2}} is wrong because a relationship has no key attribute of its own."
  },
  {
    "id": "E1-Q10",
    "exam": 1,
    "no": 10,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "Which of the following statements about a Weak Entity Type in the ER model is FALSE?",
    "options": [
      "A weak entity does not have enough attributes of its own to form an independent primary key.",
      "The identifying relationship linking a weak entity to its owner entity always has cardinality ratio M:N.",
      "A weak entity must participate totally in its identifying relationship.",
      "The partial key of a weak entity is shown with a dashed underline."
    ],
    "answer": "B",
    "explanation": "The identifying relationship between the owner entity (the 1 side) and the weak entity (the N side) ALWAYS has cardinality ratio 1:N (or 1:1) and is NEVER M:N.",
    "distractors": "{{0}}, {{2}} and {{3}} are all fully correct according to the textbook definition of a weak entity."
  },
  {
    "id": "E1-Q11",
    "exam": 1,
    "no": 11,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "In ERD design, when does the connection trap called the Fan Trap occur, and what is its consequence?",
    "options": [
      "It occurs when an entity is related to itself through a recursive relationship, causing an endless loop.",
      "It occurs when a relationship with partial participation loses track of orphan entities.",
      "It occurs when a model has two 1:N relationships fanning out from a single entity in the middle, making the semantic path between the two entities at the ends ambiguous or impossible to follow.",
      "It occurs when a ternary relationship is converted into binary relationships."
    ],
    "answer": "C",
    "explanation": "A Fan Trap arises when two 1:N relationships fan out from one entity in the middle (e.g. Staff <-1:N- Division -1:N-> Branch), so the direct link between Staff and Branch is lost (we cannot tell which branch a staff member works at).",
    "distractors": "{{0}} describes a recursive relationship. {{1}} is the cause of the Chasm Trap. {{3}} is a technique for decomposing a ternary relationship."
  },
  {
    "id": "E1-Q12",
    "exam": 1,
    "no": 12,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "What is the direct cause of the Chasm Trap in an ER model?",
    "options": [
      "Using too many multivalued attributes on one entity.",
      "A relationship with partial participation (min = 0) lying on the transitive path between entities.",
      "The existence of closed cycles in the relational diagram.",
      "Failing to specify a primary key for a strong entity."
    ],
    "answer": "B",
    "explanation": "A Chasm Trap appears when a relationship with partial participation (min = 0) lies on the transitive path. When the entity in the middle does not participate, the path is broken and the link between the two end entities is lost.",
    "distractors": "{{0}}, {{2}} and {{3}} are not causes of a Chasm Trap."
  },
  {
    "id": "E1-Q13",
    "exam": 1,
    "no": 13,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "Refer to FIGURE 2. The specialization of NHANVIEN into the two subclasses {TOANTHOIGIAN, BANTHOIGIAN} is marked with the letter 'd' and a double line from the superclass. What does this mean?",
    "image": "/images/csdl/E1F2.png",
    "imageCaption": "Figure 2 – Employee Classification EERD",
    "options": [
      "Disjoint and Total: every employee must be either full-time OR part-time, and cannot belong to both subclasses at once.",
      "Overlapping and Partial: an employee can be both full-time and part-time, or neither.",
      "Disjoint and Partial: some employees are neither full-time nor part-time.",
      "Overlapping and Total: every employee must belong to both subclasses at the same time."
    ],
    "answer": "A",
    "explanation": "From Figure 2: the symbol 'd' (Disjoint) means an employee cannot be both full-time and part-time. The double line from the superclass shows Total Specialization: every employee must belong to one of the two subclasses.",
    "distractors": "{{1}} confuses it with Overlapping/Partial. {{2}} confuses it with Partial. {{3}} confuses it with Overlapping."
  },
  {
    "id": "E1-Q14",
    "exam": 1,
    "no": 14,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "Refer to FIGURE 2. The specialization of NHANVIEN into the two subclasses {KYSU, QUANLY} is marked with the letter 'o' and a single line from the superclass. Which statement is TRUE?",
    "image": "/images/csdl/E1F2.png",
    "imageCaption": "Figure 2 – Employee Classification EERD",
    "options": [
      "An employee may be either an Engineer or a Manager, but not both.",
      "Every employee in the company must be an Engineer or a Manager.",
      "If an employee is not an Engineer, that person must be a Manager.",
      "An employee can be both an Engineer and a Manager, and there can be employees who are neither."
    ],
    "answer": "D",
    "explanation": "From Figure 2: the symbol 'o' (Overlapping) allows an employee to belong to several subclasses at once (both Engineer and Manager). The single line from the superclass shows Partial specialization (some employees are neither engineers nor managers, e.g. office staff).",
    "distractors": "{{0}}, {{1}} and {{2}} all describe the semantics of Overlapping and Partial incorrectly."
  },
  {
    "id": "E1-Q15",
    "exam": 1,
    "no": 15,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "What is the most fundamental difference between a Category (Union Type) and a Shared Subclass in the EER model?",
    "options": [
      "A Shared Subclass inherits selectively, whereas a Category inherits all attributes of its superclasses.",
      "A Shared Subclass is a subclass of the INTERSECTION of its superclasses (which must share the same key), whereas a Category is a subclass of the UNION of its superclasses (which may have completely different primary keys).",
      "A Category applies only to weak entities, whereas a Shared Subclass applies to strong entities.",
      "A Category can never be mapped to a relational database."
    ],
    "answer": "B",
    "explanation": "A Shared Subclass is the intersection (AND) of its superclasses and requires them to share the same primary key. In contrast, a Category (Union Type) is the union (OR) of its superclasses, which may have completely different structures and primary keys (e.g. PERSON, BANK, COMPANY).",
    "distractors": "{{0}} is backwards (a Category inherits selectively). {{2}} is wrong because both apply to ordinary entities. {{3}} is wrong because a Category can be mapped using a surrogate key."
  },
  {
    "id": "E1-Q16",
    "exam": 1,
    "no": 16,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "The Entity Integrity Constraint in the relational model states that:",
    "options": [
      "No primary key attribute value may be NULL in a base relation.",
      "A foreign key may not reference a primary key that does not exist.",
      "Every attribute in a table must be non-NULL.",
      "The primary key must always be a single atomic attribute."
    ],
    "answer": "A",
    "explanation": "The Entity Integrity Constraint states that no primary key attribute (including any component of a composite key) may be NULL in a base relation.",
    "distractors": "{{1}} is the Referential Integrity Constraint. {{2}} is wrong because non-key columns may still be NULL unless declared NOT NULL. {{3}} is wrong because a primary key can be a composite of several columns."
  },
  {
    "id": "E1-Q17",
    "exam": 1,
    "no": 17,
    "chapter": "3",
    "lo": "L.O.2.2",
    "question": "According to the standard ER-to-relational mapping algorithm (Step 6), a multivalued attribute A of an entity type E (with primary key K) is transformed into:",
    "options": [
      "A single column in table E holding a comma-separated string of the values.",
      "Several columns A1, A2, A3, ... added directly to table E, one per maximum number of values.",
      "A new relation R containing attribute A and a foreign key K referencing E; the primary key of R is the set {K, A}.",
      "A new foreign key in table E pointing to a lookup table."
    ],
    "answer": "C",
    "explanation": "Under mapping Step 6, a multivalued attribute A of E(K) must be split off into a new table R(K, A), where K is a foreign key referencing E and the primary key of R is {K, A}.",
    "distractors": "{{0}} violates 1NF (non-atomic values). {{1}} is inflexible and limits the number of values. {{3}} contradicts the mapping rule."
  },
  {
    "id": "E1-Q18",
    "exam": 1,
    "no": 18,
    "chapter": "3",
    "lo": "L.O.2.2",
    "question": "When mapping a binary 1:N relationship between relation S (the 1 side) and relation T (the N side) using the foreign-key approach (Step 4), we:",
    "options": [
      "Place the primary key of T into table S as a foreign key.",
      "Must always create a new intermediate relation holding the two foreign keys of S and T.",
      "Place the primary key of S into table T as a foreign key, together with the relationship's attributes (if any).",
      "Merge S and T into a single table."
    ],
    "answer": "C",
    "explanation": "Mapping rule for 1:N (Step 4): always put the primary key of the 1 side into the N-side table (table T) as a foreign key, together with any attributes of the relationship.",
    "distractors": "{{0}} is wrong because placing the FK on the 1 side would violate 1NF or create multivalued data. {{1}} is unnecessary (a separate table is used only when both sides participate partially and NULLs are to be avoided entirely). {{3}} applies only to the merged approach for 1:1 relationships."
  },
  {
    "id": "E1-Q19",
    "exam": 1,
    "no": 19,
    "chapter": "3",
    "lo": "L.O.2.2",
    "question": "When mapping a weak entity type W (with partial key PKey) that depends on an owner entity type E (with primary key EKey) through an identifying relationship (Step 2), the primary key of table W will be:",
    "options": [
      "PKey alone.",
      "EKey alone, acting as both PK and FK.",
      "A surrogate key generated automatically by the DBMS.",
      "The composite key {EKey, PKey}, where EKey is also a foreign key referencing E."
    ],
    "answer": "D",
    "explanation": "Mapping rule Step 2: the primary key of the weak-entity table W is the combination of its own Partial Key and the Primary Key of the owner entity: PK = {EKey, PKey}.",
    "distractors": "{{0}} lacks EKey, so it cannot distinguish weak entities of different owners. {{1}} loses the partial key. {{2}} is not the standard Chen/Elmasri rule."
  },
  {
    "id": "E1-Q20",
    "exam": 1,
    "no": 20,
    "chapter": "3",
    "lo": "L.O.2.2",
    "question": "Among the options for mapping an EER specialization to a relational database (Step 8), Option 8B (Subclass relations only – create tables for the subclasses but none for the superclass) is ONLY allowed under which strict condition?",
    "options": [
      "The specialization is Partial.",
      "The specialization is Overlapping.",
      "The specialization is Total and Disjoint.",
      "It can be applied to any specialization without conditions."
    ],
    "answer": "C",
    "explanation": "Option 8B creates tables only for subclasses and drops the superclass table. If the specialization is Partial, superclass entities that belong to no subclass would DISAPPEAR entirely (data loss). Therefore 8B may ONLY be used when the specialization is TOTAL and DISJOINT.",
    "distractors": "{{0}} causes serious data loss. {{1}} causes duplicated data across the subclass tables. {{3}} is wrong because 8B has the strictest conditions of applicability."
  },
  {
    "id": "E1-Q21",
    "exam": 1,
    "no": 21,
    "chapter": "3",
    "lo": "L.O.2.2",
    "question": "EMPLOYEE and PARKING_SPOT are linked by a 1:1 relationship ASSIGNED_TO in which BOTH sides participate partially. Which mapping statement is MOST correct?",
    "options": [
      "The two entity types must be merged into a single relation with all their attributes.",
      "FK on either side, nullable and UNIQUE; or a separate relation with UNIQUE on both columns.",
      "A 1:1 relationship with partial participation on both sides is invalid in ER.",
      "An FK must be placed on both sides to guarantee 1:1."
    ],
    "answer": "B",
    "explanation": "Placing an FK alone gives 1:N; adding UNIQUE on the FK column enforces 1:1. With partial participation on both sides, the FK column will contain NULLs, so a cross-reference relation ASSIGNED_TO(Ssn, SpotNo) with UNIQUE(Ssn) and UNIQUE(SpotNo) is an alternative. [Question bank: Ch.2 Q.74]",
    "notes": [
      "Merging suits total participation on both sides.",
      null,
      "It is a normal situation.",
      "Two FKs store the fact twice and may contradict each other."
    ],
    "qb": "2-74"
  },
  {
    "id": "E1-Q22",
    "exam": 1,
    "no": 22,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "Which kind of real-world query is the Division operation (R ÷ S) best suited to answer directly?",
    "options": [
      "Find the employees who work on ALL the projects controlled by department 5.",
      "Find the employees with the highest salary in their department.",
      "Compute the total salary and number of employees of each branch.",
      "Find the customers who have never placed an order."
    ],
    "answer": "A",
    "explanation": "Division (÷) is the classic operation for answering questions with the quantifier 'FOR ALL' (universal quantification), e.g. 'Find the employees who work on ALL projects of department X'.",
    "distractors": "{{1}} uses MAX/ORDER BY. {{2}} uses aggregate functions and grouping (ℑ). {{3}} uses Difference or NOT EXISTS."
  },
  {
    "id": "E1-Q23",
    "exam": 1,
    "no": 23,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "The query parser produces the canonical tree π<sub>Lname</sub>(σ<sub>Dno=Dnumber AND Dname='Research'</sub>(EMPLOYEE × DEPARTMENT)). Which transformation does heuristic optimisation apply first to shrink the intermediate results?",
    "options": [
      "Keep the Cartesian product at the bottom and move every selection up to the root, so that filtering is done only once.",
      "Split the conjunctive condition and push σ<sub>Dname='Research'</sub> down onto DEPARTMENT before the two relations are combined.",
      "Push only the projection π<sub>Lname</sub> down and leave the whole selection above the Cartesian product.",
      "Replace the Cartesian product by EMPLOYEE ∪ DEPARTMENT."
    ],
    "answer": "B",
    "explanation": "Rules 1 and 2 of the heuristic optimiser: break up σ with AND into a cascade, then push each simple selection as far down the tree as possible. σ<sub>Dname='Research'</sub> only uses DEPARTMENT, so it is applied to that leaf first and the product/join then works on a single row instead of the whole table.",
    "notes": [
      "That is exactly the inefficient canonical tree; heuristics move selections down, not up.",
      null,
      "Projections are pushed down too, but the key first step is pushing the selection down to the leaves.",
      "The two relations are not union-compatible; ∪ has a different meaning."
    ]
  },
  {
    "id": "E1-Q24",
    "exam": 1,
    "no": 24,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "In standard SQL, what is the fundamental difference between a PRIMARY KEY constraint and a UNIQUE constraint on a column?",
    "options": [
      "A table can have several PRIMARY KEYs but at most one UNIQUE constraint.",
      "A UNIQUE constraint automatically generates foreign keys to other tables.",
      "A UNIQUE column may contain NULL values (even several, depending on the DBMS), whereas a PRIMARY KEY column may never contain NULL.",
      "There is no difference; the two constraints are completely synonymous."
    ],
    "answer": "C",
    "explanation": "A PRIMARY KEY must be both UNIQUE and NOT NULL under the entity integrity constraint. A column with a UNIQUE constraint may still contain NULL (because, under three-valued logic, NULL is not equal to itself).",
    "distractors": "{{0}} is backwards (a table has exactly one PRIMARY KEY but may have several UNIQUE constraints). {{1}} and {{3}} misstate the nature of the constraints."
  },
  {
    "id": "E1-Q25",
    "exam": 1,
    "no": 25,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "When a foreign key is declared with the option 'ON DELETE SET NULL', what happens if a row in the parent (referenced) table is deleted?",
    "options": [
      "The foreign-key column of the corresponding child rows is automatically set to NULL (provided the column allows NULL).",
      "The system rejects the delete and raises a referential-integrity violation error.",
      "All child rows whose foreign key references the deleted parent row are automatically deleted too.",
      "The parent row is deleted but the foreign-key values in the child table keep their old values."
    ],
    "answer": "A",
    "explanation": "ON DELETE SET NULL specifies that when a parent row is deleted, the DBMS automatically updates the corresponding foreign-key column in the child table to NULL (provided the FK column has no NOT NULL constraint).",
    "distractors": "{{1}} is the behaviour of RESTRICT / NO ACTION. {{2}} is the behaviour of CASCADE. {{3}} is a referential-integrity violation."
  },
  {
    "id": "E1-Q26",
    "exam": 1,
    "no": 26,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "In SQL, suppose an employee has a NULL value in the column Luong (salary). When running the query 'SELECT * FROM NHANVIEN WHERE Luong > 10000 OR Luong <= 10000;', does this employee appear in the result, and why?",
    "options": [
      "Yes, because a value must be either greater than, or less than or equal to, 10000.",
      "Yes, because NULL is converted to 0 by default before the comparison.",
      "The system raises a syntax error because a number cannot be compared with NULL.",
      "No, because every comparison with NULL returns Unknown; Unknown OR Unknown is still Unknown, and the WHERE clause keeps only rows whose condition evaluates to TRUE."
    ],
    "answer": "D",
    "explanation": "According to SQL's three-valued logic truth table, any arithmetic comparison with NULL (including > or <=) returns UNKNOWN. The expression 'Unknown OR Unknown' is still UNKNOWN. The WHERE clause keeps only tuples evaluating to TRUE, so the row with a NULL Luong is discarded.",
    "distractors": "{{0}} reasons with classical two-valued logic, which is wrong for databases. {{1}} is wrong because NULL means missing data, not zero. {{2}} is wrong because the statement is syntactically valid."
  },
  {
    "id": "E1-Q27",
    "exam": 1,
    "no": 27,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "In the SQL statement 'SELECT * FROM NHANVIEN WHERE NgaySinh LIKE '__8_______';', what does this filter mean for the date-of-birth value?",
    "options": [
      "Find employees whose date of birth is exactly 10 characters long, with the 3rd character being the digit 8 (e.g. born in 198x).",
      "Find employees whose date of birth contains at least one digit 8 anywhere.",
      "Find employees born in August.",
      "Find employees whose birth year ends with the digit 8."
    ],
    "answer": "A",
    "explanation": "In SQL, the underscore '_' stands for exactly one arbitrary character. The pattern '__8_______' has two underscores first, the character '8' in position 3, and seven underscores after it – exactly 10 characters in total.",
    "distractors": "{{1}} would use '%8%'. {{2}} and {{3}} do not match the fixed positions of the wildcard characters."
  },
  {
    "id": "E1-Q28",
    "exam": 1,
    "no": 28,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "The table NHANVIEN has 10 rows; in column Luong, 2 rows are NULL and the remaining 8 rows have valid salaries totalling 80,000. What are the results of 'SELECT COUNT(*), COUNT(Luong), AVG(Luong) FROM NHANVIEN;', respectively?",
    "options": [
      "10, 10, 8000",
      "10, 8, 10000",
      "8, 8, 10000",
      "10, 8, 8000"
    ],
    "answer": "B",
    "explanation": "COUNT(*) counts all rows = 10. COUNT(Luong) automatically skips rows where Luong is NULL, so it counts only 8. AVG(Luong) divides the total salary (80,000) by the number of valid rows (8) = 10,000 (not by 10).",
    "distractors": "{{0}}, {{2}} and {{3}} all confuse how COUNT(*) and COUNT(column) treat NULL, or the denominator of AVG."
  },
  {
    "id": "E1-Q29",
    "exam": 1,
    "no": 29,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "Consider the logical query processing order of the clauses in a standard SQL statement. Which sequence is CORRECT?",
    "options": [
      "SELECT -> FROM -> WHERE -> GROUP BY -> HAVING -> ORDER BY",
      "FROM & JOIN -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY",
      "FROM -> SELECT -> WHERE -> GROUP BY -> HAVING -> ORDER BY",
      "WHERE -> FROM -> GROUP BY -> HAVING -> SELECT -> ORDER BY"
    ],
    "answer": "B",
    "explanation": "The standard logical processing order in SQL is: FROM & JOIN -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY. The SELECT clause is processed almost last, just before ORDER BY.",
    "distractors": "{{0}}, {{2}} and {{3}} are textual (syntax) orderings, not the logical execution order of the query processor."
  },
  {
    "id": "E1-Q30",
    "exam": 1,
    "no": 30,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "Which statement correctly distinguishes the WHERE clause from the HAVING clause in SQL?",
    "options": [
      "WHERE filters groups after grouping, whereas HAVING filters individual rows before grouping.",
      "WHERE and HAVING can be substituted for each other in every case.",
      "WHERE filters individual rows before grouping and may NOT contain aggregate functions; HAVING filters groups after grouping and commonly contains aggregate functions.",
      "HAVING can exist on its own without a FROM clause."
    ],
    "answer": "C",
    "explanation": "WHERE filters individual rows before data is grouped and must never contain aggregate functions (such as SUM or COUNT). HAVING filters groups after grouping and is used to place conditions on aggregate functions.",
    "distractors": "{{0}} is exactly backwards. {{1}} is wrong because their scope and timing differ. {{3}} is wrong because HAVING always accompanies a query block that has a FROM clause."
  },
  {
    "id": "E1-Q31",
    "exam": 1,
    "no": 31,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "To list all departments with their manager's name (showing 'Unassigned' if the department currently has no manager), which of the following SQL statements is the most standard?",
    "options": [
      "SELECT D.TenPB, E.HoTen FROM PHONGBAN D INNER JOIN NHANVIEN E ON D.TruongPhong = E.MaNV;",
      "SELECT D.TenPB, COALESCE(E.HoTen, 'Unassigned') AS NguoiQuanLy FROM PHONGBAN D LEFT OUTER JOIN NHANVIEN E ON D.TruongPhong = E.MaNV;",
      "SELECT D.TenPB, E.HoTen FROM PHONGBAN D RIGHT OUTER JOIN NHANVIEN E ON D.TruongPhong = E.MaNV;",
      "SELECT D.TenPB, E.HoTen FROM PHONGBAN D, NHANVIEN E WHERE D.TruongPhong = E.MaNV;"
    ],
    "answer": "B",
    "explanation": "To keep all departments (including those without a head), a LEFT OUTER JOIN is required. To replace NULL with the string 'Unassigned', the standard ANSI SQL function is COALESCE(E.HoTen, 'Unassigned').",
    "distractors": "{{0}} and {{3}} are INNER JOINs and would lose departments without a head. {{2}} is a RIGHT OUTER JOIN, which keeps all employees."
  },
  {
    "id": "E1-Q32",
    "exam": 1,
    "no": 32,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "Table R has 5 rows and table S has 3 rows. No tuple pair between R and S satisfies the join condition. How many rows are returned by INNER JOIN, LEFT OUTER JOIN and FULL OUTER JOIN, respectively?",
    "options": [
      "0 rows, 5 rows, 8 rows",
      "0 rows, 3 rows, 5 rows",
      "15 rows, 5 rows, 8 rows",
      "0 rows, 0 rows, 0 rows"
    ],
    "answer": "A",
    "explanation": "Since no rows match: INNER JOIN returns 0 rows. LEFT OUTER JOIN keeps all 5 rows of R on the left and pads the right side with NULL = 5 rows. FULL OUTER JOIN keeps all 5 rows of R and all 3 rows of S = 5 + 3 = 8 rows.",
    "distractors": "{{1}}, {{2}} and {{3}} all miscount the rows according to the definitions of the Outer Joins."
  },
  {
    "id": "E1-Q33",
    "exam": 1,
    "no": 33,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "In PL/SQL server-side programming, when writing a row-level trigger (FOR EACH ROW) that validates and normalises data BEFORE it is written (BEFORE INSERT OR UPDATE), which statement is TRUE?",
    "options": [
      "An AFTER trigger may directly assign new values to the pseudo-record :NEW.",
      "The pseudo-record :OLD has defined values in an INSERT event.",
      "The pseudo-record :NEW has defined values in a DELETE event.",
      "A BEFORE trigger may read and directly modify the values of the pseudo-record :NEW before the row is written to the table, whereas an AFTER trigger may only read :NEW (read-only)."
    ],
    "answer": "D",
    "explanation": "In a row-level trigger, the pseudo-record :NEW represents the data about to be written. A BEFORE trigger may reassign :NEW to clean/normalise data before it is written to disk. Once written (AFTER), :NEW becomes read-only. :OLD does not exist for INSERT, and :NEW does not exist for DELETE.",
    "distractors": "{{0}} is wrong because an AFTER trigger cannot modify :NEW. {{1}} is wrong because an INSERT has no old data. {{2}} is wrong because a DELETE has no new data."
  },
  {
    "id": "E1-Q34",
    "exam": 1,
    "no": 34,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "Which query lists the PROJECTS on which at least TWO DIFFERENT employees work, WITHOUT using aggregate functions?",
    "options": [
      "`SELECT P.Pname FROM PROJECT P WHERE EXISTS (SELECT * FROM WORKS_ON W1, WORKS_ON W2 WHERE W1.Pno = P.Pnumber AND W2.Pno = P.Pnumber AND W1.Essn <> W2.Essn);`",
      "`SELECT Pname FROM PROJECT WHERE Pnumber IN (SELECT Pno FROM WORKS_ON);`",
      "`SELECT Pname FROM PROJECT, WORKS_ON WHERE Pnumber = Pno AND Essn >= 2;`",
      "`SELECT P.Pname FROM PROJECT P WHERE EXISTS (SELECT * FROM WORKS_ON W1, WORKS_ON W2 WHERE W1.Pno = P.Pnumber AND W2.Pno = P.Pnumber);`"
    ],
    "answer": "A",
    "explanation": "Joining WORKS_ON with itself finds two assignment rows of the same project with different employees; such a pair exists only if at least two different employees work on it. [Question bank: Ch.4 Q.144]",
    "notes": [
      null,
      "Also at least one employee.",
      "It compares an SSN with the number 2, which is meaningless.",
      "W1 and W2 may be the same row, so a project with ONE employee also qualifies."
    ],
    "qb": "4-144"
  },
  {
    "id": "E1-Q35",
    "exam": 1,
    "no": 35,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "Which grouping of standard SQL numeric types into integer types and floating-point types is CORRECT?",
    "options": [
      "Integer: FLOAT, REAL, DOUBLE PRECISION; floating-point: INT, SMALLINT.",
      "Integer: NUMBER only; floating-point: DECIMAL only.",
      "Integer: INTEGER/INT, SMALLINT; floating-point: FLOAT/REAL, DOUBLE PRECISION.",
      "Integer: BIT(n); floating-point: BIT VARYING(n)."
    ],
    "answer": "C",
    "explanation": "SQL numeric types: integers (INTEGER/INT, SMALLINT), floating-point (FLOAT or REAL, DOUBLE PRECISION) and formatted numbers DECIMAL(i, j)/NUMERIC(i, j) with precision i and scale j. [Question bank: Ch.4 Q.6]",
    "notes": [
      "The two groups are swapped.",
      "The standard defines several numeric types in each group.",
      null,
      "BIT(n) types are bit strings, not numbers."
    ],
    "qb": "4-6"
  },
  {
    "id": "E1-Q36",
    "exam": 1,
    "no": 36,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "The CUSTOMER table already contains rows. What happens when `ALTER TABLE CUSTOMER ADD Email VARCHAR(50) NOT NULL;` is executed?",
    "options": [
      "All existing rows are deleted.",
      "Every existing row automatically receives an empty string in Email.",
      "The column applies only to rows inserted later.",
      "It fails: old rows would get NULL in a NOT NULL column (a DEFAULT is needed)."
    ],
    "answer": "D",
    "explanation": "When a column is added, the existing tuples get its DEFAULT value or NULL. With NOT NULL and no DEFAULT this is impossible, so the statement must include a DEFAULT clause, or the column is added as nullable, filled with UPDATE, and then constrained. [Question bank: Ch.4 Q.29]",
    "notes": [
      "ALTER TABLE never deletes rows.",
      "No value is supplied automatically without DEFAULT.",
      "A column exists for every row of the table.",
      null
    ],
    "qb": "4-29"
  },
  {
    "id": "E1-Q37",
    "exam": 1,
    "no": 37,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "What does the query below return?",
    "code": "SELECT E.Fname, E.Lname\nFROM   EMPLOYEE E JOIN EMPLOYEE S ON E.Super_ssn = S.Ssn\nWHERE  E.Dno <> S.Dno;",
    "options": [
      "The employees who have no supervisor.",
      "The supervisors who manage at least one department of the company.",
      "Employees whose direct supervisor works in a different department.",
      "Every employee who works in a department."
    ],
    "answer": "C",
    "explanation": "EMPLOYEE is joined with itself: E plays the supervisee, S the supervisor (E.Super_ssn = S.Ssn). The WHERE condition compares their departments. Aliases are required to use the same relation twice. [Question bank: Ch.4 Q.74]",
    "notes": [
      "The inner join drops employees without a supervisor.",
      "Nothing refers to DEPARTMENT or managers.",
      null,
      "The condition compares each employee with his or her supervisor."
    ],
    "qb": "4-74"
  },
  {
    "id": "E1-Q38",
    "exam": 1,
    "no": 38,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "What happens when `DELETE FROM ORDERS;` (with no WHERE clause) is executed?",
    "options": [
      "All rows are deleted; the empty table remains.",
      "The table ORDERS is removed from the schema.",
      "It raises an error because the condition is missing.",
      "Only the first row is deleted."
    ],
    "answer": "A",
    "explanation": "DELETE removes tuples from ONE table (other tables are affected only through referential actions such as ON DELETE CASCADE). Without WHERE all tuples are removed; the definition stays. [Question bank: Ch.4 Q.82]",
    "notes": [
      null,
      "That is DROP TABLE.",
      "WHERE is optional in DELETE.",
      "Every row qualifies."
    ],
    "qb": "4-82"
  },
  {
    "id": "E1-Q39",
    "exam": 1,
    "no": 39,
    "chapter": "5",
    "lo": "L.O.2.3",
    "question": "Based on Armstrong's axioms and their derived rules, which inference rule is COMPLETELY WRONG (a classic exam trap)?",
    "options": [
      "Left-side decomposition: if XY -> Z then X -> Z and Y -> Z.",
      "Right-side decomposition: if X -> YZ then X -> Y and X -> Z.",
      "Augmentation: if X -> Y then XZ -> YZ for any attribute set Z.",
      "Union: if X -> Y and X -> Z then X -> YZ."
    ],
    "answer": "A",
    "explanation": "A classic exam trap: the decomposition rule IR4 applies ONLY TO THE RIGHT SIDE (X -> YZ implies X -> Y and X -> Z). Decomposing the left side (XY -> Z implies X -> Z) is COMPLETELY WRONG (e.g. {MaNV, MaDA} -> SoGio does not imply MaNV -> SoGio).",
    "distractors": "{{1}}, {{2}} and {{3}} are all perfectly valid Armstrong axioms and corollaries."
  },
  {
    "id": "E1-Q40",
    "exam": 1,
    "no": 40,
    "chapter": "5",
    "lo": "L.O.2.3",
    "question": "Given the relation R(A, B, C, D, E) with the set of functional dependencies F = {A -> B, BC -> D, E -> C}, the closure of the attribute set {A, E}+ is:",
    "options": [
      "{A, E}",
      "{A, B, E}",
      "{A, B, C, E}",
      "{A, B, C, D, E} (i.e. the entire schema R, so {A, E} is a superkey)"
    ],
    "answer": "D",
    "explanation": "Closure computation: start with {A, E}+ = {A, E}. Apply A -> B to get {A, B, E}. Apply E -> C to get {A, B, C, E}. Apply BC -> D to get {A, B, C, D, E} = R. Since the closure contains all attributes of R, {A, E} is a superkey (and a candidate key because it is minimal).",
    "distractors": "{{0}}, {{1}} and {{2}} have not applied all the transitive functional dependencies."
  },
  {
    "id": "E1-Q41",
    "exam": 1,
    "no": 41,
    "chapter": "5",
    "lo": "L.O.2.3",
    "question": "A set of functional dependencies F_min is called a Minimal Cover of F if it satisfies which of the following conditions?",
    "options": [
      "Every FD in F_min has a right-hand side consisting of exactly one single attribute.",
      "No attribute can be removed from the left-hand side of any FD while keeping equivalence (no extraneous attribute on the left).",
      "No FD can be removed from F_min while keeping equivalence (no redundant FD).",
      "All three conditions A, B and C hold simultaneously."
    ],
    "answer": "D",
    "explanation": "By the textbook's standard definition (Algorithm 15.2), a minimal cover F_min must satisfy all of the following at once: (1) single-attribute right-hand sides; (2) no extraneous attributes on the left; (3) no redundant FDs.",
    "distractors": "{{0}}, {{1}} and {{2}} each give only part of the necessary conditions; {{3}} is the complete and most accurate answer."
  },
  {
    "id": "E1-Q42",
    "exam": 1,
    "no": 42,
    "chapter": "5",
    "lo": "L.O.2.3",
    "question": "A relation schema R is already in First Normal Form (1NF). What is the NECESSARY AND SUFFICIENT condition for R to also be in Second Normal Form (2NF)?",
    "options": [
      "No attribute takes the value NULL.",
      "There is no transitive dependency among non-key attributes.",
      "Every functional dependency has a superkey as its left-hand side.",
      "Every non-prime attribute is fully functionally dependent on every candidate key, i.e. there is no partial dependency on a part of a key."
    ],
    "answer": "D",
    "explanation": "2NF requires that the relation be in 1NF and that NO PARTIAL DEPENDENCY exist of any non-prime attribute on a proper subset of any candidate key.",
    "distractors": "{{0}} is a null-value check. {{1}} is the condition for 3NF (eliminating transitive dependencies). {{2}} is the condition for BCNF."
  },
  {
    "id": "E1-Q43",
    "exam": 1,
    "no": 43,
    "chapter": "5",
    "lo": "L.O.2.3",
    "question": "Which statement correctly states the difference between Third Normal Form (3NF) and Boyce-Codd Normal Form (BCNF)?",
    "options": [
      "3NF is stricter than BCNF in how it handles NULL values.",
      "Every relation in 3NF is automatically in BCNF.",
      "BCNF requires that for every non-trivial FD X -> A, X must be a superkey; 3NF is more relaxed: X need not be a superkey as long as A is a prime attribute.",
      "Decomposition into BCNF always preserves all of the original functional dependencies."
    ],
    "answer": "C",
    "explanation": "BCNF is strict: for every non-trivial FD X -> A, X must be a superkey. 3NF relaxes this: X need not be a superkey if A is a prime attribute (belongs to at least one candidate key).",
    "distractors": "{{0}} is wrong in substance. {{1}} is wrong because BCNF is stricter than 3NF. {{3}} is wrong because decomposition into BCNF may sacrifice dependency preservation."
  },
  {
    "id": "E1-Q44",
    "exam": 1,
    "no": 44,
    "chapter": "5",
    "lo": "L.O.2.3",
    "question": "When normalising a relation schema R into sub-relations R1, R2, ..., Rn, which criterion is ABSOLUTELY REQUIRED to guarantee that the decomposed data can be recombined exactly into the original state without generating spurious tuples?",
    "options": [
      "The Dependency Preservation property.",
      "The number of sub-relations after decomposition must be less than 3.",
      "All sub-relations must have the same number of attributes.",
      "The Lossless (Nonadditive) Join property."
    ],
    "answer": "D",
    "explanation": "The Lossless Join property is an ABSOLUTELY REQUIRED criterion. If it is violated, joining the sub-relations back together produces spurious tuples that corrupt the original data.",
    "distractors": "{{0}} is a desirable property but may be sacrificed when moving to BCNF. {{1}} and {{2}} are not normalisation criteria."
  },
  {
    "id": "E1-Q45",
    "exam": 1,
    "no": 45,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "A data file has r = 20,000 records, each of size R = 100 bytes. The disk block size is B = 1024 bytes and an unspanned organisation is used. What are the blocking factor (bfr) and the number of disk blocks b needed to store this file, respectively?",
    "options": [
      "bfr = 10.24 records/block; b = 1,954 blocks",
      "bfr = 11 records/block; b = 1,819 blocks",
      "bfr = 10 records/block; b = 2,000 blocks",
      "bfr = 10 records/block; b = 20,000 blocks"
    ],
    "answer": "C",
    "explanation": "Standard formula: bfr = floor(B / R) = floor(1024 / 100) = 10 records/block. Number of blocks: b = ceil(r / bfr) = ceil(20,000 / 10) = 2,000 blocks.",
    "distractors": "{{0}} is wrong because bfr must be an integer (floor). {{1}} rounds incorrectly. {{3}} mistakes the number of blocks for the number of records."
  },
  {
    "id": "E1-Q46",
    "exam": 1,
    "no": 46,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "The file EMPLOYEE is physically sorted on Dno, a NON-KEY field (many employees share the same Dno). Which statement is CORRECT?",
    "options": [
      "The file may have a primary index on Ssn and a clustering index on Dno at the same time.",
      "An index on Dno is a sparse clustering index, and the file cannot also have a primary index.",
      "A clustering index must be dense, with one entry for every record of the file.",
      "A primary index on Dno can be built, because a primary index may be defined on any ordering field."
    ],
    "answer": "B",
    "explanation": "Primary index = file ordered on a key field; clustering index = file ordered on a non-key field; both are sparse. Since a file has a single physical ordering, it can have at most one primary OR one clustering index, plus any number of secondary indexes.",
    "notes": [
      "Both index types need the file to be ordered on their field; a file has only one physical order.",
      null,
      "A clustering index is sparse: one entry per distinct value, pointing to the first block holding it.",
      "A primary index requires the ordering field to be a key (unique values)."
    ]
  },
  {
    "id": "E1-Q47",
    "exam": 1,
    "no": 47,
    "chapter": "7",
    "lo": "L.O.3.3",
    "question": "In Discretionary Access Control (DAC), when the administrator executes 'REVOKE SELECT ON NHANVIEN FROM UserA CASCADE;', what happens in the authorization graph?",
    "options": [
      "The system revokes UserA's SELECT privilege, but other users who were previously granted the privilege by UserA keep theirs.",
      "The system rejects the revoke and raises an error if UserA has ever granted the privilege to others.",
      "The system revokes UserA's SELECT privilege and automatically revokes, in cascade, the SELECT privilege of every user who received it directly or indirectly from UserA (unless they have another independent grant path).",
      "The whole NHANVIEN table is locked and nobody can access it."
    ],
    "answer": "C",
    "explanation": "The CASCADE option of REVOKE performs a recursive revocation: every privilege that UserA passed on to other users on the NHANVIEN table is automatically revoked down the chain.",
    "distractors": "{{0}} is the behaviour without cascading. {{1}} is the behaviour of the RESTRICT option (the command is rejected with an error if other users depend on it). {{3}} is wrong in substance."
  },
  {
    "id": "E1-Q48",
    "exam": 1,
    "no": 48,
    "chapter": "7",
    "lo": "L.O.3.3",
    "question": "In the Bell-LaPadula Mandatory Access Control (MAC) model with security levels (TS >= S >= C >= U), the 'Star Property (*-Property)', also called the 'NO WRITE-DOWN' rule, states that:",
    "options": [
      "A subject with clearance S may only write to objects whose security level is equal to or higher than S; writing information down to a lower-level object is strictly forbidden, in order to defeat Trojan Horse malware that steals data.",
      "A subject may only read objects whose security level is equal to or lower than its own.",
      "The subject with the highest level may overwrite any object in the system.",
      "All users may write data to the public (Unclassified) level."
    ],
    "answer": "A",
    "explanation": "The Star Property (*-Property / NO WRITE-DOWN) in the Bell-LaPadula model states that a subject at security level S may write only to objects at level >= S, and writing to lower-level objects is strictly forbidden to prevent a Trojan Horse from copying classified information into a public area.",
    "distractors": "{{1}} is the Simple Security Property (NO READ-UP). {{2}} and {{3}} violate the multilevel security principles."
  },
  {
    "id": "E1-Q49",
    "exam": 1,
    "no": 49,
    "chapter": "7",
    "lo": "L.O.3.3",
    "question": "In the Role-Based Access Control (RBAC) model, what is the practical meaning of the Static Separation of Duties (SSD) principle?",
    "options": [
      "A user may never log in to the system outside working hours.",
      "It specifies that a user cannot be assigned two roles with a conflict of interest at the same time (e.g. one person cannot hold both the 'Accountant who prepares payment vouchers' role and the 'Treasurer who approves payments' role).",
      "Each role may contain at most one user.",
      "A user's privileges are automatically revoked after 30 days."
    ],
    "answer": "B",
    "explanation": "Static Separation of Duties (SSD) in RBAC prevents internal fraud by forbidding the assignment of two conflicting roles to the same user (for example, the person who prepares an invoice cannot also approve its payment).",
    "distractors": "{{0}} is a Temporal Constraint. {{2}} and {{3}} are unrelated to the SoD principle."
  },
  {
    "id": "E1-Q50",
    "exam": 1,
    "no": 50,
    "chapter": "7",
    "lo": "L.O.3.3",
    "question": "Which pairing of security concepts is CORRECT?",
    "options": [
      "Authentication is carried out with GRANT/REVOKE, while authorization is the password check at login.",
      "Both terms are synonyms for encrypting data at rest.",
      "Authentication checks who the user is; authorization decides what the user may do.",
      "Authorization must always be checked before the user is authenticated."
    ],
    "answer": "C",
    "explanation": "Authentication verifies identity (login, password, certificate). Authorization decides which operations the authenticated account may perform on which objects (GRANT/REVOKE, roles). Access control combines both. Confusing them is exam trap 1 of the security chapter.",
    "notes": [
      "The two roles are reversed.",
      "Encryption is a separate countermeasure; it does not identify users or grant rights.",
      null,
      "Privileges can only be checked once the system knows who the user is."
    ]
  },
  {
    "id": "E2-Q1",
    "exam": 2,
    "no": 1,
    "chapter": "1",
    "lo": "L.O.1.1",
    "question": "Which statement matches the definitions used in this course?",
    "options": [
      "A database system and a DBMS are the same thing: the software package alone.",
      "Data and information are synonyms: information is simply data typed in through the keyboard.",
      "Data are recorded facts with implicit meaning; a database also stores its own description.",
      "A database is any set of files stored on the same disk, whether or not the data in them are related."
    ],
    "answer": "C",
    "explanation": "Elmasri's definitions: data = recorded facts with implicit meaning; database = logically related, shared data with a self-description, designed for an organisation's information needs; DBMS = general-purpose software to define, construct, manipulate and share databases; database system = DB + DBMS.",
    "notes": [
      "Database system = the database itself + the DBMS software.",
      "Information is data that has been processed or put into context to support decisions.",
      null,
      "A database requires logically related data and a description (catalog) of them."
    ]
  },
  {
    "id": "E2-Q2",
    "exam": 2,
    "no": 2,
    "chapter": "1",
    "lo": "L.O.1.1",
    "question": "Which pairing of an end-user category with an example is CORRECT?",
    "options": [
      "Sophisticated user – a manager who accesses the database only occasionally, each time with a different information need.",
      "Standalone user – a person who keeps a personal database with a ready-made package, e.g. a personal expense tracker.",
      "Casual user – a bank teller who runs the same deposit transaction hundreds of times a day.",
      "Parametric user – an engineer who writes complex analytical SQL to model a new product."
    ],
    "answer": "B",
    "explanation": "The four end-user groups: casual (occasional, different needs each time), parametric/naive (largest group, canned transactions), sophisticated (engineers, analysts who write their own complex requests) and standalone (personal databases with packaged software).",
    "notes": [
      "Occasional access with varying needs describes the casual user.",
      null,
      "Repeating canned transactions through a fixed interface is the parametric (naive) user.",
      "Writing one's own complex requests is the sophisticated user."
    ]
  },
  {
    "id": "E2-Q3",
    "exam": 2,
    "no": 3,
    "chapter": "1",
    "lo": "L.O.1.1",
    "question": "The Sales and the Accounting departments each keep their own customer file. A customer moves house and only Sales updates the address. Which problem of the file-based approach does this show, and how does the database approach remove it?",
    "options": [
      "Program–operation dependence; it is removed by writing more application programs.",
      "Redundant copies became inconsistent; storing the address once removes the problem.",
      "Weak security; it is removed by encrypting the two files.",
      "Missing concurrency control; it is removed by letting the operating system lock both files."
    ],
    "answer": "B",
    "explanation": "In the file-based approach each department keeps its own copy (redundancy). When only one copy is updated the copies disagree (inconsistency). Integrating the data into one shared database, with each fact stored in one place and integrity constraints enforced by the DBMS, removes uncontrolled redundancy.",
    "notes": [
      "More separate programs would create even more copies of the data.",
      null,
      "Encryption does not eliminate the duplicated, conflicting copies.",
      "Nobody updated the data at the same time, so concurrency is not the issue."
    ]
  },
  {
    "id": "E2-Q4",
    "exam": 2,
    "no": 4,
    "chapter": "1",
    "lo": "L.O.1.3",
    "question": "In the ANSI/SPARC Three-Schema Architecture, changing the internal storage layout (such as creating a new B+-Tree index or altering block organization) without modifying the conceptual schema or user application views demonstrates which property?",
    "options": [
      "Logical Data Independence",
      "Physical Data Independence",
      "Program-Operation Dependency",
      "Schema Snapshot Consistency"
    ],
    "answer": "B",
    "explanation": "Physical Data Independence (B) is the ability to modify internal physical schemas without altering conceptual schemas.",
    "distractors": "Logical data independence (A) refers to altering conceptual schemas without changing external views."
  },
  {
    "id": "E2-Q5",
    "exam": 2,
    "no": 5,
    "chapter": "1",
    "lo": "L.O.1.3",
    "question": "In a classical DBMS that uses a separate language for each level of the three-schema architecture, which language specifies the INTERNAL schema (file organisation, access paths such as indexes)?",
    "options": [
      "SDL – Storage Definition Language.",
      "VDL – View Definition Language.",
      "DCL – Data Control Language.",
      "DML – Data Manipulation Language."
    ],
    "answer": "A",
    "explanation": "DDL defines conceptual (and external) schemas, SDL the internal schema, VDL the views, DML manipulates data and DCL controls access/transactions. In modern relational DBMSs SQL plays all these roles and SDL survives as DBA parameters and CREATE INDEX.",
    "notes": [
      null,
      "VDL defines external schemas (user views) and their mapping to the conceptual schema.",
      "DCL handles privileges (GRANT/REVOKE) and transaction control (COMMIT/ROLLBACK).",
      "DML retrieves, inserts, deletes and updates data."
    ]
  },
  {
    "id": "E2-Q6",
    "exam": 2,
    "no": 6,
    "chapter": "2",
    "lo": "L.O.1.2",
    "question": "A PERSON entity type has the attribute {AddressPhone({Phone(AreaCode, Number)}, Address(Street, City, Zip))}. What do the braces { } and parentheses ( ) express?",
    "options": [
      "( ) marks multivalued attributes and { } marks composite attributes.",
      "Both symbols only mean that the attribute is optional and may be NULL.",
      "{ } marks multivalued and ( ) composite components; nesting gives a complex attribute.",
      "{ } marks key attributes and ( ) marks derived attributes."
    ],
    "answer": "C",
    "explanation": "Elmasri's textual notation: multivalued attributes are written in braces { } and composite attributes in parentheses ( ). Arbitrary nesting of the two produces a complex attribute, e.g. a set of (phone, address) pairs per person.",
    "notes": [
      "The two symbols are swapped.",
      "Optionality (NULL) is not expressed by these brackets.",
      null,
      "Keys are underlined and derived attributes are drawn with dashed ovals."
    ]
  },
  {
    "id": "E2-Q7",
    "exam": 2,
    "no": 7,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "Refer to FIGURE 1. DNumber is drawn as an underlined attribute of DEPARTMENT. What does this mean?",
    "image": "/images/csdl/E2F1.png",
    "imageCaption": "Figure 1 – University Management ERD",
    "options": [
      "DNumber must be the only key; DEPARTMENT can never have another candidate key such as DName.",
      "DNumber is unique only in today's data; duplicates may appear later if users need them.",
      "DNumber is a partial key that identifies a department only together with its owner entity.",
      "DNumber is a key: its values must be unique in every possible entity set of DEPARTMENT."
    ],
    "answer": "D",
    "explanation": "An underlined attribute expresses a key (uniqueness) constraint: its value distinguishes each entity in the entity set, and the constraint must hold for every extension of the entity type. An entity type may have several keys; one is later chosen as primary key.",
    "notes": [
      "An entity type may have more than one key attribute.",
      "A key is a constraint on every possible entity set, not a property of one snapshot.",
      "A partial key is drawn with a dashed underline and belongs to a weak entity.",
      null
    ]
  },
  {
    "id": "E2-Q8",
    "exam": 2,
    "no": 8,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "Refer to FIGURE 1. Using the (min, max) pairs written on the relationship Offers, which statement is CORRECT?",
    "image": "/images/csdl/E2F1.png",
    "imageCaption": "Figure 1 – University Management ERD",
    "options": [
      "Offers is M:N because both pairs contain the letter N.",
      "Offers is 1:N, and every COURSE participates totally with exactly one department.",
      "Both entity types participate partially because neither pair starts with 1.",
      "Each DEPARTMENT offers exactly one course, and each course may be offered by many departments."
    ],
    "answer": "B",
    "explanation": "A (min, max) pair is written next to the entity it describes: COURSE (1, 1) → every course is in exactly one Offers instance; DEPARTMENT (0, N) → a department offers 0..N courses. Taking the max values gives the cardinality ratio DEPARTMENT:COURSE = 1:N; min = 1 on COURSE gives total participation.",
    "notes": [
      "The max values are N (department) and 1 (course), so the ratio is 1:N.",
      null,
      "COURSE has min = 1, i.e. total participation (double line).",
      "This reads (1, 1) for DEPARTMENT, i.e. reads the pairs from the wrong side."
    ]
  },
  {
    "id": "E2-Q9",
    "exam": 2,
    "no": 9,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "Refer to FIGURE 1. Why are the role names 'Course' and 'Prerequisite' written on the two lines of the relationship Prereq?",
    "image": "/images/csdl/E2F1.png",
    "imageCaption": "Figure 1 – University Management ERD",
    "options": [
      "Role names are compulsory on every relationship, including ones between different entity types.",
      "They show that Prereq is a weak relationship that identifies COURSE.",
      "They indicate that Prereq has degree 3 (ternary).",
      "Prereq is a recursive relationship: COURSE takes part twice, so role names are required to tell which course is the prerequisite of which."
    ],
    "answer": "D",
    "explanation": "A recursive (unary/self-referencing) relationship involves the same entity type in two different roles. Without role names (like supervisor/supervisee in SUPERVISION) the meaning of each participation is ambiguous, so the handbook lists forgetting them as an exam trap.",
    "notes": [
      "For ordinary relationships the role is implied by the entity type name; role names are optional.",
      "An identifying relationship is drawn with a double diamond; Prereq is a normal one.",
      "Only one entity type participates, twice; it is a binary recursive relationship.",
      null
    ]
  },
  {
    "id": "E2-Q10",
    "exam": 2,
    "no": 10,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "Refer to Figure 1. In relationship Has_Sec, what does the double line connecting entity SECTION signify?",
    "image": "/images/csdl/E2F1.png",
    "imageCaption": "Figure 1 – University Management ERD",
    "options": [
      "Partial participation: some sections may exist independently without an assigned course.",
      "Overlapping specialization constraint.",
      "Total participation (existence dependency): every section must be tied to a valid course.",
      "Identifying relationship connecting two strong entities."
    ],
    "answer": "C",
    "explanation": "Double lines signify Total Participation (A) (existence dependency), requiring every section to belong to a course.",
    "distractors": "{{0}} contradicts the double line notation. {{1}} and {{3}} misidentify EER and relationship concepts."
  },
  {
    "id": "E2-Q11",
    "exam": 2,
    "no": 11,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "A ternary relationship SUPPLY(SUPPLIER, PART, PROJECT) is replaced by three binary relationships CAN_SUPPLY(SUPPLIER, PART), USES(PROJECT, PART) and SUPPLIES(SUPPLIER, PROJECT). Which statement is TRUE?",
    "options": [
      "The two designs are always equivalent, so binary relationships should always be preferred.",
      "The two designs are not equivalent; the binary ones can produce spurious facts.",
      "The binary design stores strictly more information than the ternary one.",
      "A ternary relationship can never be represented in a relational schema."
    ],
    "answer": "B",
    "explanation": "A ternary relationship records facts about triples. Three binary relationships record three independent pairwise facts; recombining them may produce triples that never happened. Exam trap 7 of the ER chapter: check equivalence before splitting a ternary relationship.",
    "notes": [
      "The ternary fact (s, j, p) is lost; the designs are generally not equivalent.",
      null,
      "It stores different, independent facts and loses the combined (s, j, p) fact.",
      "Mapping Step 7 maps an n-ary relationship to its own relation."
    ]
  },
  {
    "id": "E2-Q12",
    "exam": 2,
    "no": 12,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "A schema has DIVISION 1:N BRANCH and DIVISION 1:N STAFF, and users cannot tell at which branch a staff member works (a Fan Trap). How should the model be restructured?",
    "options": [
      "Add a derived attribute NumberOfStaff to DIVISION.",
      "Turn STAFF into a weak entity of DIVISION.",
      "Restructure the path as DIVISION 1:N BRANCH 1:N STAFF.",
      "Make the participation of STAFF partial (min = 0)."
    ],
    "answer": "C",
    "explanation": "A Fan Trap occurs when two 1:N relationships fan out from the same central entity. The fix is to restructure the model so that the path needed by queries exists explicitly (Division has Branches, each Branch has Staff).",
    "notes": [
      "A count does not tell which branch each person works at.",
      "The path from STAFF to BRANCH would still be missing.",
      null,
      "Partial participation is the cause of a Chasm Trap, not a cure for a Fan Trap."
    ]
  },
  {
    "id": "E2-Q13",
    "exam": 2,
    "no": 13,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "Refer to FIGURE 2. The category OWNER is attached to its 'U' circle by a SINGLE line. What does this express?",
    "image": "/images/csdl/E2F2.png",
    "imageCaption": "Figure 2 – Vehicle Licensing EERD",
    "options": [
      "Every person and every bank must own at least one vehicle.",
      "The specialization of VEHICLE is overlapping.",
      "OWNER is a partial category: only some persons and banks are owners.",
      "An owner must be both a PERSON and a BANK at the same time."
    ],
    "answer": "C",
    "explanation": "Like specializations, categories can be total or partial. Total category: every entity of the union of the superclasses belongs to the category (double line); partial: only some do (single line). Do not confuse total category with total specialization (exam trap 5).",
    "notes": [
      "That would be a total category, drawn with a double line.",
      "VEHICLE's specialization is marked 'd' (disjoint) and is unrelated to OWNER's line.",
      null,
      "That is intersection (shared subclass), not union."
    ]
  },
  {
    "id": "E2-Q14",
    "exam": 2,
    "no": 14,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "Refer to Figure 2. Entity OWNER is modeled with a circle containing 'U'. What does this represent in EER terminology?",
    "image": "/images/csdl/E2F2.png",
    "imageCaption": "Figure 2 – Vehicle Licensing EERD",
    "options": [
      "A Shared Subclass representing the set intersection (AND) of PERSON and BANK.",
      "An attribute-defined specialization based on vehicle registration tax.",
      "A weak entity type with two owner parent entities.",
      "A Category (Union Type) representing a collection of entities that is a subset of the UNION of two distinct superclasses (PERSON and BANK)."
    ],
    "answer": "D",
    "explanation": "A circle with 'U' represents a Category (Union Type) (B), which is a subset of the union of distinct superclasses (PERSON U BANK).",
    "distractors": "{{0}} describes a Shared Subclass (intersection). {{1}} and {{2}} describe unrelated concepts."
  },
  {
    "id": "E2-Q15",
    "exam": 2,
    "no": 15,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "What is the difference between specialization and generalization in the EER model?",
    "options": [
      "Generalization creates subclasses, specialization creates categories.",
      "Specialization always produces overlapping subclasses, generalization always disjoint ones.",
      "Specialization works top-down from a superclass; generalization works bottom-up from existing types.",
      "They are identical processes and give different diagrams."
    ],
    "answer": "C",
    "explanation": "Example: starting from EMPLOYEE and creating SECRETARY, ENGINEER is specialization; starting from CAR and TRUCK and creating VEHICLE is generalization. Both result in a superclass/subclass hierarchy; a generalized superclass is usually total because it is built from existing subclasses.",
    "notes": [
      "Categories (union types) are a different construct.",
      "Disjointness is an independent constraint in both processes.",
      null,
      "They give the same kind of hierarchy but proceed in opposite directions."
    ]
  },
  {
    "id": "E2-Q16",
    "exam": 2,
    "no": 16,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "STUDENT(StuID, CitizenID, Email, Name): StuID, CitizenID and Email are each unique. Which statement is CORRECT?",
    "options": [
      "{StuID, Name} is a superkey but not a candidate key, because removing Name still leaves a superkey (StuID).",
      "The primary key must be the candidate key with the most attributes.",
      "{StuID, Name} is a candidate key because it uniquely identifies every tuple.",
      "STUDENT can have only one candidate key, so CitizenID and Email cannot be keys."
    ],
    "answer": "A",
    "explanation": "Superkey = any set of attributes that distinguishes tuples. Candidate key = minimal superkey. Primary key = the candidate key chosen by the designer; the others become alternate (secondary/UNIQUE) keys.",
    "notes": [
      null,
      "Any candidate key can be chosen; usually the simplest one.",
      "A candidate key must be minimal; Name is superfluous.",
      "Each of StuID, CitizenID and Email is a candidate key; one is chosen as primary key."
    ]
  },
  {
    "id": "E2-Q17",
    "exam": 2,
    "no": 17,
    "chapter": "3",
    "lo": "L.O.2.2",
    "question": "A 1:1 relationship MANAGES links EMPLOYEE (partial: few employees manage) and DEPARTMENT (total: every department has a manager). With the foreign-key approach (Step 3), where should the FK go?",
    "options": [
      "In DEPARTMENT, as Mgr_ssn, because DEPARTMENT participates totally.",
      "In EMPLOYEE (Managed_dno), because EMPLOYEE is the larger table.",
      "A new relation MANAGES(Ssn, Dnumber) is mandatory for every 1:1 relationship.",
      "In both tables, so the relationship is stored twice."
    ],
    "answer": "A",
    "explanation": "For a 1:1 relationship the FK approach puts the key of one side into the other; choose the side with total participation to avoid NULLs (exam trap 5). Alternatives: merge both entities if both are total, or use a cross-reference relation.",
    "notes": [
      null,
      "Most employees manage nothing, so this column would be mostly NULL.",
      "The cross-reference relation is only one option, mainly for partial–partial cases.",
      "Storing it twice creates redundancy and update anomalies."
    ]
  },
  {
    "id": "E2-Q18",
    "exam": 2,
    "no": 18,
    "chapter": "3",
    "lo": "L.O.2.2",
    "question": "In EER mapping Option 8D (Single relation with multiple Boolean flags), when is this option most appropriate compared to Option 8C?",
    "options": [
      "When subclasses are Disjoint and have very few shared attributes.",
      "When the superclass has over 50 subclasses.",
      "When each subclass requires an entirely independent surrogate key.",
      "When subclasses are Overlapping, enabling an entity instance to simultaneously have multiple Boolean flag values set to TRUE."
    ],
    "answer": "D",
    "explanation": "Option 8D (Multiple Boolean flags) (B) is ideal for Overlapping subclasses, allowing multiple flags to be TRUE simultaneously.",
    "distractors": "{{0}} is better served by Option 8C. {{1}} causes excessive sparse columns. {{2}} relates to Option 9."
  },
  {
    "id": "E2-Q19",
    "exam": 2,
    "no": 19,
    "chapter": "3",
    "lo": "L.O.2.2",
    "question": "When mapping the Category OWNER in Figure 2 (whose superclasses PERSON with key SSN and BANK with key BCode have different primary keys), what is the required relational mapping technique (Step 9)?",
    "image": "/images/csdl/E2F2.png",
    "imageCaption": "Figure 2 – Vehicle Licensing EERD",
    "options": [
      "Create a surrogate primary key (e.g., OwnerId) for table OWNER, and insert OwnerId as a foreign key into both PERSON and BANK relations.",
      "Create two separate foreign keys SSN and BCode in table VEHICLE, allowing both to be NULL.",
      "Merge table PERSON and table BANK into a single unified relation.",
      "Discard entity OWNER and convert relationship Owns into a 1:1 join."
    ],
    "answer": "A",
    "explanation": "Mapping a Category with disparate superclass keys (B) requires creating a surrogate key (OwnerId) in the Category table.",
    "distractors": "{{1}} creates sparse foreign keys. {{2}} forces incompatible schemas together. {{3}} removes vital domain semantics."
  },
  {
    "id": "E2-Q20",
    "exam": 2,
    "no": 20,
    "chapter": "3",
    "lo": "L.O.2.2",
    "question": "Refer to FIGURE 1. How is the recursive M:N relationship Prereq mapped to the relational model?",
    "image": "/images/csdl/E2F1.png",
    "imageCaption": "Figure 1 – University Management ERD",
    "options": [
      "Prereq needs no relation because recursive relationships are not mapped.",
      "A new relation PREREQ(CourseNo) with primary key {CourseNo}.",
      "Add one column PrereqNo to COURSE as a foreign key referencing COURSE.",
      "PREREQ(CourseNo, PrereqNo) with key {CourseNo, PrereqNo}, both referencing COURSE."
    ],
    "answer": "D",
    "explanation": "Step 5 (M:N) applies to recursive relationships too: the relationship relation contains the key of COURSE twice, renamed by role (CourseNo, PrereqNo); together they form the primary key and each references COURSE.",
    "notes": [
      "Every relationship must be mapped; recursive ones use two FKs to the same table.",
      "One column cannot record which course is a prerequisite of which.",
      "A single FK column only works for a 1:N recursive relationship (like Super_ssn); Prereq is M:N.",
      null
    ]
  },
  {
    "id": "E2-Q21",
    "exam": 2,
    "no": 21,
    "chapter": "3",
    "lo": "L.O.2.2",
    "question": "ROOM is a weak entity type owned by HOTEL(HotelID, Name), with partial key RoomNo, and ROOM has a multivalued attribute Amenities. Which mapping is CORRECT?",
    "options": [
      "HOTEL(HotelID, Name); ROOM(HotelID, RoomNo, …); ROOM_AMENITY(RoomNo, Amenity)",
      "HOTEL(HotelID, Name); ROOM(HotelID, RoomNo, …); ROOM_AMENITY(HotelID, RoomNo, Amenity)",
      "HOTEL(HotelID, Name, Amenities); ROOM(RoomNo, …)",
      "HOTEL(HotelID, Name); ROOM(HotelID, RoomNo, Amenities)"
    ],
    "answer": "B",
    "explanation": "Two rules apply together: (1) a weak entity's key = owner key + partial key, so ROOM is keyed by (HotelID, RoomNo); (2) a multivalued attribute becomes its own relation that references the WHOLE key of its entity, here (HotelID, RoomNo). [Question bank: Ch.2 Q.72]",
    "notes": [
      "The multivalued table must reference the FULL key of ROOM; RoomNo alone repeats across hotels.",
      null,
      "Amenities belong to rooms, and ROOM must include the owner's key.",
      "A multivalued attribute cannot be stored as one column (1NF)."
    ],
    "qb": "2-72"
  },
  {
    "id": "E2-Q22",
    "exam": 2,
    "no": 22,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "Relation R has 4 attributes and 50 tuples; relation S has 3 attributes and 20 tuples. What are the degree and the cardinality of R × S?",
    "options": [
      "Degree 7 and cardinality 70.",
      "Degree 12 and cardinality 70.",
      "Degree 7 and cardinality 1,000.",
      "Degree 4 and cardinality 1,000."
    ],
    "answer": "C",
    "explanation": "R × S combines every tuple of R with every tuple of S: degree = n + m = 4 + 3 = 7, cardinality = |R| × |S| = 50 × 20 = 1,000 (exam trap 4).",
    "notes": [
      "Cardinalities must be multiplied: 50 × 20.",
      "Degrees are added (4 + 3), not multiplied, and cardinalities are multiplied, not added.",
      null,
      "All attributes of both relations appear in the result."
    ]
  },
  {
    "id": "E2-Q23",
    "exam": 2,
    "no": 23,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "EMPLOYEE(Ssn, Name, Dno) and DEPARTMENT(Dno, Dname) both have an attribute named Dno. How does EMPLOYEE * DEPARTMENT (natural join) differ from the equijoin EMPLOYEE ⋈<sub>EMPLOYEE.Dno = DEPARTMENT.Dno</sub> DEPARTMENT?",
    "options": [
      "They differ in the number of tuples but never in the number of attributes.",
      "The natural join can use any comparison operator, such as < or ≥.",
      "The natural join keeps both Dno columns, while the equijoin removes one of them.",
      "The natural join keeps only one Dno column (4 attributes); the equijoin keeps both (5)."
    ],
    "answer": "D",
    "explanation": "An equijoin is a theta join whose condition uses only '='; each pair of compared attributes appears twice with identical values. The natural join * removes that redundant second copy automatically (exam trap 5).",
    "notes": [
      "Both return the same matching tuples; only the duplicate column differs.",
      "That describes a theta join; the natural join is an equality join.",
      "It is the other way round.",
      null
    ]
  },
  {
    "id": "E2-Q24",
    "exam": 2,
    "no": 24,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "Consider a foreign key defined as: FOREIGN KEY (DeptNo) REFERENCES DEPARTMENT(DNumber) ON DELETE CASCADE. What occurs when a record in DEPARTMENT is deleted?",
    "options": [
      "The DBMS aborts the delete operation and raises an integrity error.",
      "The DeptNo in referencing child records is automatically updated to NULL.",
      "All child records in the referencing table with the matching DeptNo are automatically deleted.",
      "The DBMS moves the referencing child records into an archive log table."
    ],
    "answer": "C",
    "explanation": "ON DELETE CASCADE (C) automatically deletes all matching child rows in the referencing table when the parent row is deleted.",
    "distractors": "{{0}} describes RESTRICT. {{1}} describes SET NULL. {{3}} is not a standard relational action."
  },
  {
    "id": "E2-Q25",
    "exam": 2,
    "no": 25,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "Why does the following query fail with an execution error? SELECT Dno, AVG(Salary) AS AvgSal FROM EMPLOYEE WHERE AvgSal > 30000 GROUP BY Dno;",
    "options": [
      "Because column alias AvgSal cannot be used in the WHERE clause since WHERE is evaluated before SELECT, and aggregate functions are not permitted in WHERE.",
      "Because AVG() cannot be applied to numeric columns.",
      "Because GROUP BY must appear before WHERE.",
      "Because Dno is not enclosed in single quotes."
    ],
    "answer": "A",
    "explanation": "WHERE runs before SELECT (A), so alias AvgSal does not yet exist, and aggregate functions are strictly forbidden in WHERE.",
    "distractors": "{{1}}, {{2}} and {{3}} provide false explanations for the syntax error."
  },
  {
    "id": "E2-Q26",
    "exam": 2,
    "no": 26,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "Consider the query: SELECT * FROM EMPLOYEE WHERE Dno NOT IN (SELECT Dnumber FROM DEPARTMENT WHERE Budget > 100000); If the subquery returns the result set {1, 4, NULL}, what will the main query return?",
    "options": [
      "An empty set (zero rows), because val NOT IN (..., NULL) evaluates to UNKNOWN for every tuple, which is filtered out by the WHERE clause.",
      "All employees whose Dno is not 1 and not 4.",
      "All employees whose Dno IS NULL.",
      "A syntax error because subqueries cannot return NULL values."
    ],
    "answer": "A",
    "explanation": "When a subquery returns a set containing NULL, 'NOT IN' evaluates to UNKNOWN for every comparison, returning an EMPTY SET (B).",
    "distractors": "{{1}} and {{2}} fall into the classic SQL NOT IN NULL trap. {{3}} is incorrect."
  },
  {
    "id": "E2-Q27",
    "exam": 2,
    "no": 27,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "Which classification of SQL commands is CORRECT?",
    "options": [
      "GRANT is DDL because it creates a privilege object.",
      "COMMIT is DML because it writes the data to disk.",
      "ALTER TABLE is DML because it changes the table.",
      "ALTER is DDL, UPDATE is DML, GRANT is DCL, COMMIT is TCL."
    ],
    "answer": "D",
    "explanation": "SQL groups its commands into DDL (CREATE, ALTER, DROP), DML (SELECT, INSERT, UPDATE, DELETE) and DCL/TCL (GRANT, REVOKE; COMMIT, ROLLBACK). SQL is one comprehensive declarative language that covers all three.",
    "notes": [
      "GRANT/REVOKE belong to the data control language.",
      "COMMIT ends a transaction; it is transaction control.",
      "ALTER changes the schema, so it is a DDL command.",
      null
    ]
  },
  {
    "id": "E2-Q28",
    "exam": 2,
    "no": 28,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "The statement below is executed. Which statement is TRUE?",
    "code": "CREATE TABLE STAFF (\n  Ssn   CHAR(9) PRIMARY KEY,\n  Phone VARCHAR(15),\n  Dno   INT NOT NULL DEFAULT 1\n);",
    "options": [
      "An INSERT that omits Phone is rejected because Phone has no DEFAULT value.",
      "Dno must be supplied in every INSERT because a DEFAULT clause makes the column mandatory.",
      "Ssn is implicitly NOT NULL, and an omitted Phone becomes NULL.",
      "Ssn may contain one NULL because NOT NULL was not written explicitly."
    ],
    "answer": "C",
    "explanation": "Without a DEFAULT clause, an omitted column receives NULL (if NULLs are allowed). Primary-key columns are always implicitly NOT NULL. DEFAULT 1 means: use 1 when the INSERT does not provide Dno.",
    "notes": [
      "When no DEFAULT is declared, the default value is NULL.",
      "DEFAULT supplies 1 when Dno is omitted.",
      null,
      "Primary key attributes are implicitly NOT NULL (entity integrity)."
    ]
  },
  {
    "id": "E2-Q29",
    "exam": 2,
    "no": 29,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "Using SQL three-valued logic, with U = UNKNOWN, what are the values of (FALSE AND U), (TRUE OR U) and (NOT U)?",
    "options": [
      "U, U, U.",
      "U, TRUE, FALSE.",
      "FALSE, TRUE, UNKNOWN.",
      "FALSE, U, TRUE."
    ],
    "answer": "C",
    "explanation": "Memory rule from the handbook: in AND, F always wins (F AND U = F); in OR, T always wins (T OR U = T); otherwise meeting U gives U, and NOT U = U.",
    "notes": [
      "FALSE dominates AND and TRUE dominates OR, whatever the other operand is.",
      "FALSE AND anything is FALSE; NOT UNKNOWN is UNKNOWN.",
      null,
      "TRUE OR anything is TRUE, and NOT UNKNOWN stays UNKNOWN."
    ]
  },
  {
    "id": "E2-Q30",
    "exam": 2,
    "no": 30,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "Why is the following query rejected by a standard SQL DBMS?",
    "code": "SELECT Dno, Lname, COUNT(*)\nFROM EMPLOYEE\nGROUP BY Dno;",
    "options": [
      "GROUP BY must be written before FROM.",
      "Lname is selected but neither aggregated nor grouped.",
      "COUNT(*) cannot be used together with GROUP BY.",
      "Dno must also appear inside an aggregate function."
    ],
    "answer": "B",
    "explanation": "Every column in SELECT that is not inside an aggregate must appear in GROUP BY; otherwise a group with several Lname values would have no single value to show (exam trap 6). The converse is not required: a GROUP BY column need not appear in SELECT.",
    "notes": [
      "The written order is SELECT–FROM–WHERE–GROUP BY.",
      null,
      "COUNT(*) is evaluated once per group.",
      "Grouping attributes may be selected directly."
    ]
  },
  {
    "id": "E2-Q31",
    "exam": 2,
    "no": 31,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "Which statement correctly distinguishes a correlated nested query from an uncorrelated one?",
    "options": [
      "A correlated subquery is evaluated only once, an uncorrelated one once per outer tuple.",
      "Correlated subqueries can only be used with IN, uncorrelated ones only with EXISTS.",
      "A correlated subquery uses outer attributes and is conceptually re-run per outer row.",
      "A correlated subquery must return exactly one row."
    ],
    "answer": "C",
    "explanation": "Correlation is about references to outer variables. An uncorrelated block has none and is computed once; a correlated block behaves like the inner loop of a nested loop. Optimisers often unnest such queries into semi-joins or anti-joins.",
    "notes": [
      "The roles are reversed.",
      "Both kinds can be used with IN, EXISTS, ANY and ALL.",
      null,
      "The number of rows has nothing to do with correlation."
    ]
  },
  {
    "id": "E2-Q32",
    "exam": 2,
    "no": 32,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "In a row-level Oracle trigger, which pseudo-records are defined for each triggering event?",
    "options": [
      "All three events have both :OLD and :NEW.",
      "INSERT: only :NEW; DELETE: only :OLD; UPDATE: both.",
      "Only UPDATE triggers can use pseudo-records.",
      "INSERT has only :OLD, DELETE has only :NEW."
    ],
    "answer": "B",
    "explanation": ":NEW holds the row as it will be after the statement, :OLD the row before it. Both exist only in FOR EACH ROW triggers.",
    "notes": [
      "An inserted row has no old version and a deleted row has no new version.",
      null,
      "INSERT and DELETE row triggers can use :NEW and :OLD respectively.",
      "Reversed."
    ]
  },
  {
    "id": "E2-Q33",
    "exam": 2,
    "no": 33,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "After `OPEN c; FETCH c INTO v_ssn;` on an explicit cursor whose query returns 3 rows, what do c%ROWCOUNT and c%FOUND return?",
    "options": [
      "c%ROWCOUNT = 0 and c%FOUND = FALSE.",
      "c%ROWCOUNT = 1 and c%FOUND = FALSE.",
      "c%ROWCOUNT = 3 and c%FOUND = TRUE.",
      "c%ROWCOUNT = 1 and c%FOUND = TRUE."
    ],
    "answer": "D",
    "explanation": "Cursor attributes: %ISOPEN (is the cursor open?), %FOUND (did the last FETCH return a row?), %NOTFOUND (its negation – the result is exhausted), %ROWCOUNT (number of rows fetched so far).",
    "notes": [
      "One row was fetched successfully.",
      "%FOUND is TRUE when the last FETCH returned a row.",
      "%ROWCOUNT counts the rows fetched so far, not the size of the result.",
      null
    ]
  },
  {
    "id": "E2-Q34",
    "exam": 2,
    "no": 34,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "Using the data below, what does this query return? `SELECT E.Fname, D.Dname FROM EMPLOYEE E RIGHT JOIN DEPARTMENT D ON E.Dno = D.Dnumber WHERE E.EID IS NULL;`",
    "code": "EMPLOYEE(EID, Fname, Dno)     DEPARTMENT(Dnumber, Dname)\n(1, An,   10)                 (10, HR)\n(2, Binh, 20)                 (30, IT)\n(3, Chi,  NULL)               (50, Sales)",
    "options": [
      "Only (NULL, IT).",
      "(NULL, IT) and (NULL, Sales).",
      "(Binh, NULL) and (Chi, NULL).",
      "No rows, because every department appears in the join."
    ],
    "answer": "B",
    "explanation": "RIGHT JOIN keeps all departments. Testing IS NULL on a column that can never be NULL in EMPLOYEE (its key EID) keeps exactly the departments without employees. [Question bank: Ch.4 Q.61]",
    "notes": [
      "Sales (50) has no employee either.",
      null,
      "Those are the unmatched rows of the LEFT table.",
      "IT and Sales have no employees, so they appear only padded with NULLs."
    ],
    "qb": "4-61"
  },
  {
    "id": "E2-Q35",
    "exam": 2,
    "no": 35,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "Which statement about the standard SQL DATE data type is CORRECT?",
    "options": [
      "It is a variable-length character string.",
      "It also stores hours, minutes and seconds.",
      "It has eight positions in the form DD-MM-YY.",
      "Ten positions: YEAR, MONTH, DAY in the form YYYY-MM-DD."
    ],
    "answer": "D",
    "explanation": "SQL date/time types: DATE (YYYY-MM-DD), TIME (HH:MM:SS), TIMESTAMP (date + time, with fractional seconds, optionally WITH TIME ZONE) and INTERVAL. [Question bank: Ch.4 Q.7]",
    "notes": [
      "DATE is its own type.",
      "Date plus time is TIMESTAMP.",
      "The standard form is YYYY-MM-DD.",
      null
    ],
    "qb": "4-7"
  },
  {
    "id": "E2-Q36",
    "exam": 2,
    "no": 36,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "Which situation can cause an error when foreign keys are declared inside CREATE TABLE statements?",
    "options": [
      "A foreign key column that contains NULL.",
      "A foreign key that references the primary key of its own table.",
      "A foreign key made of more than one attribute.",
      "Circular references, or referencing a table that does not exist yet."
    ],
    "answer": "D",
    "explanation": "When table A references B and B references A (e.g. EMPLOYEE.Dno → DEPARTMENT and DEPARTMENT.Mgr_ssn → EMPLOYEE), one constraint cannot be declared until the other table exists; it is added later with ALTER TABLE … ADD CONSTRAINT. [Question bank: Ch.4 Q.12]",
    "notes": [
      "NULL in an FK is allowed unless declared NOT NULL.",
      "Self-references (e.g. Super_ssn) are legal.",
      "Composite foreign keys are legal.",
      null
    ],
    "qb": "4-12"
  },
  {
    "id": "E2-Q37",
    "exam": 2,
    "no": 37,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "ORDERS(OrderID, CustID, OrderDate) must be copied into ORDER_ARCHIVE(OrderID, CustID, OrderDate, ArchivedOn), which already holds older archived rows; ArchivedOn must be today's date. Which statement is CORRECT?",
    "options": [
      "`INSERT INTO ORDER_ARCHIVE SELECT O.*, SYSDATE FROM ORDERS O;`",
      "`INSERT INTO ORDER_ARCHIVE (OrderID, CustID, OrderDate) SELECT * FROM ORDERS;` followed by `UPDATE ORDER_ARCHIVE SET ArchivedOn = SYSDATE;`",
      "`INSERT INTO ORDER_ARCHIVE VALUES (SELECT * FROM ORDERS, SYSDATE);`",
      "It is impossible with INSERT; a stored procedure is required."
    ],
    "answer": "A",
    "explanation": "INSERT INTO T [(columns)] SELECT … loads the result of a query into a table. O.* gives three columns and SYSDATE the fourth, in the right order. [Question bank: Ch.4 Q.80; Ch.4 Q.85]",
    "notes": [
      null,
      "The UPDATE without WHERE also overwrites the dates of older archived rows.",
      "VALUES cannot contain a multi-row query.",
      "INSERT … SELECT loads query results directly."
    ],
    "qb": "4-80,4-85"
  },
  {
    "id": "E2-Q38",
    "exam": 2,
    "no": 38,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "What does the query below return?",
    "code": "SELECT E.Fname\nFROM   EMPLOYEE E, DEPARTMENT D\nWHERE  E.Super_ssn = D.Mgr_ssn AND E.Dno = D.Dnumber;",
    "options": [
      "The first names of all employees of the company.",
      "Employees whose supervisor is the manager of their own department.",
      "The first names of employees who are both a supervisor and a department manager.",
      "The first names of all department managers."
    ],
    "answer": "B",
    "explanation": "Each employee row is joined with its own department (Dno = Dnumber); the other condition keeps it only if the employee's supervisor is that department's manager. Without DISTINCT, duplicates could appear in general. [Question bank: Ch.4 Q.75]",
    "notes": [
      "The WHERE clause restricts the rows.",
      null,
      "Super_ssn is compared with Mgr_ssn, so the employee is the supervisee.",
      "Nothing selects the manager's own name."
    ],
    "qb": "4-75"
  },
  {
    "id": "E2-Q39",
    "exam": 2,
    "no": 39,
    "chapter": "5",
    "lo": "L.O.2.3",
    "question": "Given F = {A → B, BC → D}, which functional dependency can be inferred by the pseudotransitivity rule?",
    "options": [
      "B → D",
      "A → D",
      "D → BC",
      "AC → D"
    ],
    "answer": "D",
    "explanation": "Pseudotransitivity: if X → Y and WY → Z then WX → Z. With X = A, Y = B, W = C, Z = D we get CA → D. It follows from augmentation (AC → BC) and transitivity (BC → D).",
    "notes": [
      "Left-hand-side decomposition of BC → D is invalid.",
      "D also needs C; A alone does not determine it.",
      "FDs are not symmetric (exam trap 7).",
      null
    ]
  },
  {
    "id": "E2-Q40",
    "exam": 2,
    "no": 40,
    "chapter": "5",
    "lo": "L.O.2.3",
    "question": "R(A, B, C, D) has the candidate keys {A, B} and {C}; the primary key chosen is {A, B}. Which attributes are PRIME?",
    "options": [
      "A, B and C.",
      "Only C.",
      "Only A and B.",
      "A, B, C and D."
    ],
    "answer": "A",
    "explanation": "An attribute is prime if it is a member of some candidate key; otherwise it is non-prime. The distinction matters for 2NF/3NF, which constrain only non-prime attributes.",
    "notes": [
      null,
      "A and B are members of the candidate key {A, B}.",
      "Prime attributes belong to ANY candidate key, not only to the primary key (exam trap 1).",
      "D belongs to no candidate key."
    ]
  },
  {
    "id": "E2-Q41",
    "exam": 2,
    "no": 41,
    "chapter": "5",
    "lo": "L.O.2.3",
    "question": "Which statement correctly distinguishes F⁺ from X⁺?",
    "options": [
      "F⁺ is a set of attributes, while X⁺ is a set of functional dependencies.",
      "F⁺ and X⁺ are two notations for the same concept.",
      "X⁺ contains only attributes appearing on right-hand sides of FDs in F.",
      "F⁺: all FDs inferable from F; X⁺: all attributes determined by X."
    ],
    "answer": "D",
    "explanation": "F⁺ (closure of a set of FDs) can be huge; X⁺ (closure of an attribute set) is computed with a simple algorithm and is used to test X → Y (Y ⊆ X⁺) and to find keys (X⁺ = R). [Question bank: Ch.5 Q.23]",
    "notes": [
      "It is the other way round.",
      "One is a set of dependencies, the other a set of attributes.",
      "X⁺ always contains X itself (reflexivity).",
      null
    ],
    "qb": "5-23"
  },
  {
    "id": "E2-Q42",
    "exam": 2,
    "no": 42,
    "chapter": "5",
    "lo": "L.O.2.3",
    "question": "STUDENT_COURSE(StuID, StuName, CourseID, CourseTitle) stores one tuple per enrolment. A new course that nobody has enrolled in yet cannot be stored without inventing a fake StuID. Which anomaly is this?",
    "options": [
      "Insertion anomaly.",
      "Spurious tuple anomaly.",
      "Modification (update) anomaly.",
      "Deletion anomaly."
    ],
    "answer": "A",
    "explanation": "Mixing two entity types in one relation causes the three update anomalies: insertion (cannot add a course without a student), deletion (removing the last enrolment loses the course) and modification (renaming a course needs many updates).",
    "notes": [
      null,
      "Spurious tuples come from joining a badly decomposed schema.",
      "That is having to change CourseTitle in many tuples.",
      "A deletion anomaly is losing a course's data when its last enrolment is deleted."
    ]
  },
  {
    "id": "E2-Q43",
    "exam": 2,
    "no": 43,
    "chapter": "5",
    "lo": "L.O.2.3",
    "question": "EMP_DEPT(Ssn, Ename, Dnumber, Dname) has key Ssn and the FDs Ssn → Dnumber and Dnumber → Dname. Which statement is CORRECT?",
    "options": [
      "In 2NF but not 3NF, because of the transitive dependency via Dnumber.",
      "It is in 3NF, because every attribute depends on Ssn.",
      "It is in BCNF, because Dnumber → Dname has a single-attribute left side.",
      "It is not in 2NF, because Dname depends on part of the key."
    ],
    "answer": "A",
    "explanation": "3NF forbids a non-prime attribute being transitively dependent on a key: Ssn → Dnumber → Dname with Dnumber not a superkey. Decompose into EMP(Ssn, Ename, Dnumber) and DEPT(Dnumber, Dname).",
    "notes": [
      null,
      "Dname depends on Ssn only via Dnumber, a transitive dependency.",
      "BCNF requires the left side to be a superkey; Dnumber is not.",
      "The key Ssn is a single attribute, so partial dependencies are impossible."
    ]
  },
  {
    "id": "E2-Q44",
    "exam": 2,
    "no": 44,
    "chapter": "5",
    "lo": "L.O.2.3",
    "question": "When decomposing relation R into {R1, R2}, what is the fundamental theorem guaranteeing that the decomposition is a Lossless-Join Decomposition (non-additive join)?",
    "options": [
      "R1 and R2 must have the exact same number of columns.",
      "The intersection (R1 n R2) must form a superkey of R1, OR (R1 n R2) must form a superkey of R2.",
      "The union (R1 U R2) must not contain any foreign keys.",
      "Both R1 and R2 must have at least 100 rows."
    ],
    "answer": "B",
    "explanation": "Lossless Join Theorem (B) requires that (R1 n R2) must be a superkey of R1 OR a superkey of R2.",
    "distractors": "{{0}}, {{2}} and {{3}} are irrelevant or incorrect criteria."
  },
  {
    "id": "E2-Q45",
    "exam": 2,
    "no": 45,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "A heap (unordered) file occupies b blocks. Which cost profile is CORRECT?",
    "options": [
      "Inserting is expensive because half of the records must be shifted.",
      "Deleting a record always physically compacts the file at once.",
      "Searching costs ⌈log<sub>2</sub> b⌉ block reads by binary search.",
      "Cheap insertion at the end, but an average of b/2 block reads per search."
    ],
    "answer": "D",
    "explanation": "Heap file: insertion 1–2 I/Os, linear search b/2 on average, deletion by marker plus periodic reorganisation. Good for logs and bulk loading.",
    "notes": [
      "That is the ordered file; a heap simply appends.",
      "Heap files usually set a deletion marker and reorganise periodically.",
      "Binary search needs the file to be ordered on the search field.",
      null
    ]
  },
  {
    "id": "E2-Q46",
    "exam": 2,
    "no": 46,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "A primary index has 1,024 index blocks (b<sub>i</sub> = 1,024). How many block accesses does a search for one record need using binary search on the index?",
    "options": [
      "11 block accesses.",
      "10 block accesses.",
      "1,025 block accesses.",
      "512 block accesses."
    ],
    "answer": "A",
    "explanation": "Search cost with a single-level index = ⌈log<sub>2</sub> b<sub>i</sub>⌉ + 1. The +1 is the data block pointed to by the index entry.",
    "notes": [
      null,
      "Forgets the final read of the data block (exam trap 4).",
      "Binary search never reads every index block.",
      "That is a linear scan of half the index."
    ]
  },
  {
    "id": "E2-Q47",
    "exam": 2,
    "no": 47,
    "chapter": "7",
    "lo": "L.O.3.3",
    "question": "In the Bell-LaPadula model, what does the Simple Security Property state?",
    "options": [
      "A subject may read only objects it has created itself.",
      "No read-up: a subject S may read an object O only if class(S) ≥ class(O).",
      "No write-down: S may write O only if class(S) ≤ class(O).",
      "A subject may read any object as long as it never writes to it."
    ],
    "answer": "B",
    "explanation": "MAC compares security levels TS ≥ S ≥ C ≥ U. The simple security property prevents a low-cleared subject from reading higher-classified data; the *-property prevents high-cleared subjects (or Trojan horses) from writing data down.",
    "notes": [
      "Ownership is a DAC idea, not a MAC rule.",
      null,
      "That is the *-property.",
      "Reading is restricted by the clearance comparison."
    ]
  },
  {
    "id": "E2-Q48",
    "exam": 2,
    "no": 48,
    "chapter": "7",
    "lo": "L.O.3.3",
    "question": "Why is symmetric encryption such as AES widely used for encrypting large database tables, and what is its main weakness?",
    "options": [
      "It is mainly used to create digital signatures.",
      "It is slow but cannot be broken, so it is only used for small amounts of data.",
      "Encryption and decryption use the same secret key and are very fast; the weakness is distributing that key securely to the parties.",
      "It uses a public key for encryption and a private key for decryption, so no key needs to be shared."
    ],
    "answer": "C",
    "explanation": "Symmetric: K<sub>E</sub> = K<sub>D</sub>; fast and cheap (DES – obsolete, 3DES, AES with 128/192/256-bit keys). Key distribution is the problem, which is why hybrid schemes send the symmetric key with public-key encryption.",
    "notes": [
      "Digital signatures use the sender's private key in asymmetric cryptography.",
      "Symmetric ciphers are fast; DES is now breakable by brute force.",
      null,
      "That describes asymmetric (public-key) cryptography."
    ]
  },
  {
    "id": "E2-Q49",
    "exam": 2,
    "no": 49,
    "chapter": "7",
    "lo": "L.O.3.3",
    "question": "Which of the following is an ACCOUNT-level privilege rather than a relation-level privilege in SQL discretionary access control?",
    "options": [
      "The right to CREATE TABLE in the database.",
      "UPDATE (Salary) on EMPLOYEE.",
      "REFERENCES on DEPARTMENT.",
      "SELECT on the table EMPLOYEE."
    ],
    "answer": "A",
    "explanation": "Account level (managed by the DBA): global capabilities independent of tables such as CREATE SCHEMA/TABLE/VIEW, ALTER, DROP. Relation level: SELECT, INSERT, UPDATE, DELETE, REFERENCES on individual base tables or views.",
    "notes": [
      null,
      "Column-specific privileges are relation-level.",
      "REFERENCES applies to a specific relation.",
      "A privilege on a specific table is relation-level."
    ]
  },
  {
    "id": "E2-Q50",
    "exam": 2,
    "no": 50,
    "chapter": "7",
    "lo": "L.O.3.3",
    "question": "In Role-Based Access Control (RBAC), what does a Dynamic Separation of Duties (DSD) constraint enforce?",
    "options": [
      "A user can never be assigned two conflicting roles under any circumstances.",
      "Roles must be deleted after 90 days of inactivity.",
      "A user may be authorized for two conflicting roles, but cannot activate both conflicting roles simultaneously in the same active user session.",
      "Privileges are dynamically encrypted when users log out."
    ],
    "answer": "C",
    "explanation": "Dynamic Separation of Duties (B) allows assignment of conflicting roles but forbids activating both within the same active session.",
    "distractors": "{{0}} defines Static Separation of Duties (SSD). {{1}} and {{3}} are fictitious."
  },
  {
    "id": "E3-Q1",
    "exam": 3,
    "no": 1,
    "chapter": "1",
    "lo": "L.O.1.1",
    "question": "In an object-oriented database, the implementation of the operation computeBonus() is rewritten, yet every program that calls it keeps working unchanged because the interface (signature) is the same. Which property is this?",
    "options": [
      "Program–data independence.",
      "Multiple views of the data.",
      "Program–operation independence.",
      "Logical data independence."
    ],
    "answer": "C",
    "explanation": "Insulation between programs and data has two forms: program–data independence (storage structure kept in the catalog, not in programs) and, in object-oriented systems, program–operation independence (an operation has an interface and an implementation; the implementation can change without affecting callers). Data abstraction hides these details.",
    "notes": [
      "That concerns changing the storage structure of data files, not the code of operations.",
      "Views give different user groups different subsets of the data.",
      null,
      "That concerns changing the conceptual schema without changing external schemas."
    ]
  },
  {
    "id": "E3-Q2",
    "exam": 3,
    "no": 2,
    "chapter": "1",
    "lo": "L.O.1.1",
    "question": "Which of the following primary responsibilities belongs exclusively to the Database Administrator (DBA), rather than Database Designers or Application Programmers?",
    "options": [
      "Writing stored procedures, cursors, and SQL queries for business applications.",
      "Designing entity-relationship diagrams and communicating with end-users to specify functional requirements.",
      "Authorizing access to the database, coordinating software acquisition, and monitoring system performance.",
      "Developing graphical user interfaces (GUIs) and client-side validation logic."
    ],
    "answer": "C",
    "explanation": "The DBA is responsible for authorizing access to the database, coordinating and monitoring its use, acquiring software/hardware resources, and optimizing system performance.",
    "distractors": "{{0}} and {{3}} are duties of Application Programmers and Software Engineers. {{1}} is the primary role of Database Designers and System Analysts."
  },
  {
    "id": "E3-Q3",
    "exam": 3,
    "no": 3,
    "chapter": "1",
    "lo": "L.O.1.1",
    "question": "Which statement about the database schema and the database state is CORRECT?",
    "options": [
      "The schema changes rarely; the state changes after every update.",
      "The schema changes with every update, while the state is fixed when the database is designed.",
      "A newly defined database has no state at all until the first tuple is inserted.",
      "The DBMS may move the database into an invalid state temporarily, as long as the schema is valid."
    ],
    "answer": "A",
    "explanation": "Schema = description of the structure and constraints (shown by a schema diagram). State = current set of data. Schema evolution is slow; the state changes constantly. A valid state satisfies every constraint declared in the schema.",
    "notes": [
      null,
      "The two notions are reversed (exam trap 2 of Chapter 1).",
      "It is in the empty state, which is a valid state.",
      "The DBMS must ensure every state is valid, i.e. satisfies all constraints of the schema."
    ]
  },
  {
    "id": "E3-Q4",
    "exam": 3,
    "no": 4,
    "chapter": "1",
    "lo": "L.O.1.3",
    "question": "Why is logical data independence considered much harder to achieve than physical data independence?",
    "options": [
      "Because logical changes always require replacing the disks.",
      "Programs and views depend directly on the logical structure.",
      "Because the external/conceptual mapping cannot be stored in the catalog.",
      "Because physical changes force every application program to be recompiled."
    ],
    "answer": "B",
    "explanation": "Physical changes (new index, different file organisation, new RAID) only require updating the conceptual/internal mapping and are invisible to queries. Conceptual changes (dropping/splitting tables, changing constraints) affect the meaning of the data that programs and views rely on.",
    "notes": [
      "Logical changes affect the conceptual schema, not the hardware.",
      null,
      "Both mappings are stored in the catalog.",
      "Physical changes are absorbed by the conceptual/internal mapping."
    ]
  },
  {
    "id": "E3-Q5",
    "exam": 3,
    "no": 5,
    "chapter": "1",
    "lo": "L.O.1.3",
    "question": "In a modern Three-Tier Client-Server database architecture, where is the business logic (application rules, tax calculations, authorization checks) primarily executed?",
    "options": [
      "On the Presentation Tier (User Client Machine) via web browser rendering engines.",
      "Solely within the Internal Schema on physical disk controllers.",
      "On the Middle Tier (Application / Web Server) situated between the client and the database server.",
      "Exclusively inside operating system kernel device drivers."
    ],
    "answer": "C",
    "explanation": "In a three-tier architecture, the middle tier (application server/web server) executes business logic, security validation, and computation, isolating user presentation (Tier 1) from raw database storage (Tier 3).",
    "distractors": "{{0}} is the Presentation Tier, responsible only for GUI rendering. {{1}} and {{3}} represent low-level physical storage components."
  },
  {
    "id": "E3-Q6",
    "exam": 3,
    "no": 6,
    "chapter": "2",
    "lo": "L.O.1.2",
    "question": "What is the difference between an entity type and an entity set?",
    "options": [
      "An entity type is one particular entity, e.g. the employee 'Nguyen Van A'.",
      "An entity set is the list of attributes of an entity type.",
      "The type is the schema (intension); the set is the current extension.",
      "They are synonyms and both change whenever an entity is inserted."
    ],
    "answer": "C",
    "explanation": "Entity = a thing in the real world; entity type = a set of entities with the same attributes (described once in the schema); entity set = the current collection of those entities. In diagrams the rectangle stands for both the type and its set.",
    "notes": [
      "A single real-world object is an entity, not an entity type.",
      "The attributes belong to the entity type (schema).",
      null,
      "Only the entity set changes; the type stays fixed."
    ]
  },
  {
    "id": "E3-Q7",
    "exam": 3,
    "no": 7,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "Refer to FIGURE 1. What is the degree of the relationship PRESCRIBES, and what does one of its instances contain?",
    "image": "/images/csdl/E3F1.png",
    "imageCaption": "Figure 1 – Hospital Management ERD",
    "options": [
      "Degree 4: the relationship itself is counted as a participant.",
      "Degree 2: each instance associates one PHYSICIAN with one PATIENT; DRUG is only an attribute.",
      "Degree 1: PRESCRIBES is a recursive relationship.",
      "Degree 3 (ternary): each instance associates one PHYSICIAN, one PATIENT and one DRUG."
    ],
    "answer": "D",
    "explanation": "The degree of a relationship type is the number of participating entity types. A relationship set of degree n is a subset of E<sub>1</sub> × … × E<sub>n</sub>; PRESCRIBES ⊆ PHYSICIAN × PATIENT × DRUG.",
    "notes": [
      "The degree counts participating entity types only.",
      "DRUG is an entity type connected to PRESCRIBES, so it is a third participant.",
      "A recursive relationship involves one entity type twice.",
      null
    ]
  },
  {
    "id": "E3-Q8",
    "exam": 3,
    "no": 8,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "In FIGURE 1, examine the structural constraint (0, N) positioned on the PHYSICIAN side of the relationship type TREATS. What does this constraint explicitly mandate?",
    "image": "/images/csdl/E3F1.png",
    "imageCaption": "Figure 1 – Hospital Management ERD",
    "options": [
      "Every physician must treat at least one patient to remain in the database.",
      "A physician may participate in 0 to N treatment instances, meaning their participation in TREATS is Partial (min = 0).",
      "A patient can only be treated by 0 physicians.",
      "The relationship TREATS must be mapped using Option 8B."
    ],
    "answer": "B",
    "explanation": "Under the (min, max) notation, min = 0 indicates partial participation (a physician can exist in the system without treating any patients), and max = N indicates an unbounded number of patients treated.",
    "distractors": "{{0}} would require min >= 1 (total participation). {{2}} misinterprets the physician side constraint as applying to patients. {{3}} refers to a relational mapping choice."
  },
  {
    "id": "E3-Q9",
    "exam": 3,
    "no": 9,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "In FIGURE 1, the entity type ADMISSION_REC is modeled as a Weak Entity Type. Which of the following statements correctly identifies its characteristics?",
    "image": "/images/csdl/E3F1.png",
    "imageCaption": "Figure 1 – Hospital Management ERD",
    "options": [
      "It possesses an independent primary key and participates partially in relationship LOGS.",
      "It lacks a primary key of its own, possesses a partial key (discriminator) AdmNo (dashed underline), and participates totally in the identifying relationship LOGS.",
      "It can exist in the database even after the associated PATIENT entity is deleted.",
      "Its relationship to PATIENT must always have a Many-to-Many (M:N) cardinality ratio."
    ],
    "answer": "B",
    "explanation": "A weak entity type lacks a primary key of its own, possesses a partial key (discriminator) represented by a dashed underline, participates totally in an identifying relationship (double diamond), and is drawn with a double rectangle.",
    "distractors": "{{0}} is false because weak entities do not have independent primary keys. {{2}} violates existential dependency: deleting the owner patient must cascade to its admission records. {{3}} is false because weak entities are related to their owner via 1:N or 1:1 identifying relationships, never M:N."
  },
  {
    "id": "E3-Q10",
    "exam": 3,
    "no": 10,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "For EMPLOYEE, ApartmentNumber is NULL for someone who lives in a detached house, and HomePhone is NULL for someone who has a phone whose number is not known yet. What do these two NULLs mean, respectively?",
    "options": [
      "Unknown; not applicable.",
      "Both mean the value 0.",
      "Both mean it is not known whether the attribute exists for the employee.",
      "Not applicable; unknown (the value exists but is missing)."
    ],
    "answer": "D",
    "explanation": "NULL in an entity's attribute can mean: (1) not applicable, (2) the value exists but is missing/unknown, (3) it is unknown whether a value exists. Overusing NULL complicates three-valued query logic.",
    "notes": [
      "The two meanings are swapped.",
      "NULL is not zero; it represents absence of a known value.",
      "That is a third kind of NULL; here both situations are known.",
      null
    ]
  },
  {
    "id": "E3-Q11",
    "exam": 3,
    "no": 11,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "Which statement about weak entity types is TRUE?",
    "options": [
      "A weak entity can be identified without any owner entity.",
      "A partial key is optional; without one, all attributes act as the partial key.",
      "Its partial key is drawn with a solid underline, like a key attribute.",
      "Every weak entity type must have its own single-attribute partial key."
    ],
    "answer": "B",
    "explanation": "A weak entity is identified by (owner's key + its partial key). When no partial key exists, all its attributes together distinguish the weak entities of the same owner.",
    "notes": [
      "It is identified through its owner via the identifying relationship.",
      null,
      "A partial key has a dashed underline.",
      "Exam trap 1 of the ER chapter: a partial key is not compulsory."
    ]
  },
  {
    "id": "E3-Q12",
    "exam": 3,
    "no": 12,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "Referring to FIGURE 1, what is the cardinality ratio of the relationship TREATS between PHYSICIAN and PATIENT?",
    "image": "/images/csdl/E3F1.png",
    "imageCaption": "Figure 1 – Hospital Management ERD",
    "options": [
      "One-to-One (1:1).",
      "One-to-Many (1:N).",
      "Many-to-Many (M:N).",
      "Recursive Unary."
    ],
    "answer": "C",
    "explanation": "In Figure 1, the TREATS relationship has max = N on the physician side and max = N on the patient side, establishing an M:N (Many-to-Many) cardinality ratio.",
    "distractors": "{{0}}, {{1}} and {{3}} represent 1:1, 1:N, and unary recursive relationships, which do not match the (0, N) and (1, N) maximum constraints shown."
  },
  {
    "id": "E3-Q13",
    "exam": 3,
    "no": 13,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "Refer to FIGURE 2. The specialization of EMPLOYEE has the name JobType written on the line from the superclass and the values 'Teller' and 'Officer' on the branches. What kind of specialization is this?",
    "image": "/images/csdl/E3F2.png",
    "imageCaption": "Figure 2 – Bank Staff and Customer EERD",
    "options": [
      "An overlapping specialization, because JobType may hold both values at once.",
      "A user-defined specialization: users decide case by case which subclass an employee joins.",
      "A category (union type) of TELLER and LOAN_OFFICER.",
      "Attribute-defined: JobType is the defining attribute."
    ],
    "answer": "D",
    "explanation": "Predicate-defined subclasses carry a condition on the line (e.g. JobType = 'Teller'); when all subclasses are defined on the same attribute, it is attribute-defined and that attribute is the defining attribute (UML: discriminator). User-defined membership is set by users/applications.",
    "notes": [
      "A single-valued defining attribute gives a disjoint ('d') specialization.",
      "User-defined subclasses have no defining condition on the diagram.",
      "A category uses a 'U' circle and goes from several superclasses to one subclass.",
      null
    ]
  },
  {
    "id": "E3-Q14",
    "exam": 3,
    "no": 14,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "Refer to FIGURE 2. The specialization of CUSTOMER into DEPOSITOR and BORROWER uses an 'o' circle and a double line from CUSTOMER. What does it express?",
    "image": "/images/csdl/E3F2.png",
    "imageCaption": "Figure 2 – Bank Staff and Customer EERD",
    "options": [
      "Overlapping and total: every customer is a depositor, a borrower or both.",
      "Overlapping and partial: some customers are neither.",
      "Nothing valid: overlapping specializations cannot be total.",
      "Disjoint and total: every customer is exactly one of the two."
    ],
    "answer": "A",
    "explanation": "Disjointness ('d' vs 'o') and completeness (single vs double line) are independent constraints, giving four combinations. Here a customer may belong to both subclasses, and none can belong to neither.",
    "notes": [
      null,
      "The double line means total.",
      "The two axes are independent; all four combinations exist (exam trap 7).",
      "'o' means overlapping, not disjoint."
    ]
  },
  {
    "id": "E3-Q15",
    "exam": 3,
    "no": 15,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "When a superclass is obtained by GENERALIZATION of existing entity types (e.g. CAR and TRUCK generalized into VEHICLE), which completeness constraint does it usually have, and why?",
    "options": [
      "No constraint can be defined for a generalization.",
      "Overlapping, because generalization is the opposite of disjoint specialization.",
      "Total, because it is built from the existing subclasses.",
      "Partial, because generalization always leaves some superclass entities unclassified."
    ],
    "answer": "C",
    "explanation": "Generalization is a bottom-up abstraction: VEHICLE is defined as the union of CARs and TRUCKs, so every VEHICLE is one of them. Specialization (top-down) may be total or partial.",
    "notes": [
      "The same constraints apply to generalization and specialization.",
      "Overlapping/disjoint is a different axis.",
      null,
      "Exam trap 6: a generalized superclass is normally total."
    ]
  },
  {
    "id": "E3-Q16",
    "exam": 3,
    "no": 16,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "What condition is strictly mandated by the Referential Integrity Constraint in the formal relational data model?",
    "options": [
      "A foreign key value in a referencing relation must either match an existing primary key value in the referenced relation, or be entirely NULL.",
      "Primary key values must never be modified once inserted.",
      "No two tuples in a relation may possess identical values for non-key attributes.",
      "Every attribute in a relation schema must be atomic and non-divisible."
    ],
    "answer": "A",
    "explanation": "Referential integrity requires that a foreign key value in a referencing relation must either match an existing primary key value in the referenced relation, or be entirely NULL.",
    "distractors": "{{1}} is an immutable data rule, not referential integrity. {{2}} refers to uniqueness. {{3}} refers to First Normal Form (atomicity)."
  },
  {
    "id": "E3-Q17",
    "exam": 3,
    "no": 17,
    "chapter": "3",
    "lo": "L.O.2.2",
    "question": "When mapping the Many-to-Many (M:N) relationship TREATS from FIGURE 1 to the relational model (Step 5 of the ER-to-Relational mapping algorithm), how must it be implemented?",
    "image": "/images/csdl/E3F1.png",
    "imageCaption": "Figure 1 – Hospital Management ERD",
    "options": [
      "By inserting PhysicianID as a foreign key into the PATIENT relation.",
      "By inserting PatientID as a foreign key into the PHYSICIAN relation.",
      "By merging PHYSICIAN and PATIENT into a single unnormalized relation.",
      "By creating a distinct cross-reference relation TREATS whose primary key is the composite set {PhysicianID, PatientID}, alongside the attribute Date."
    ],
    "answer": "D",
    "explanation": "In Step 5, an M:N relationship is mapped to a separate relation (bridge table) whose primary key is the composite set of foreign keys referencing the participating relations, plus any relationship attributes.",
    "distractors": "{{0}} and {{1}} only work for 1:N relationships. {{2}} creates unnormalized redundant tables."
  },
  {
    "id": "E3-Q18",
    "exam": 3,
    "no": 18,
    "chapter": "3",
    "lo": "L.O.2.2",
    "question": "Under what specific constraint condition is Option 8C (single relation with a single type discriminator attribute) valid when mapping an EER specialization to relations?",
    "options": [
      "It is only applicable when the subclasses are Disjoint (d), because a single type column cannot store multiple values for an entity belonging to overlapping subclasses.",
      "It can be applied to any specialization, including overlapping subclasses.",
      "It is strictly required when the specialization is Partial and Overlapping.",
      "It requires that every subclass possesses at least five local attributes."
    ],
    "answer": "A",
    "explanation": "Option 8C creates a single relation with a single type discriminator attribute. This option is only valid if the subclasses are disjoint (d), because a single type column cannot hold multiple distinct subclass values for an entity belonging to overlapping subclasses.",
    "distractors": "{{1}} and {{2}} are false because Option 8C cannot cleanly represent overlapping subclasses without multi-valued columns. {{3}} is irrelevant."
  },
  {
    "id": "E3-Q19",
    "exam": 3,
    "no": 19,
    "chapter": "3",
    "lo": "L.O.2.2",
    "question": "Refer to FIGURE 1. How is the ternary relationship PRESCRIBES (M:N:P) mapped (Step 7)?",
    "image": "/images/csdl/E3F1.png",
    "imageCaption": "Figure 1 – Hospital Management ERD",
    "options": [
      "Add DrugCode as a foreign key to PATIENT and PhysicianID as a foreign key to DRUG.",
      "A new relation PRESCRIBES(PhysicianID, PatientID, DrugCode) whose primary key is the combination of all three foreign keys.",
      "PRESCRIBES(PhysicianID, PatientID, DrugCode) with primary key {PhysicianID, PatientID} only.",
      "Three binary relations PHY_PAT, PAT_DRUG and PHY_DRUG."
    ],
    "answer": "B",
    "explanation": "Step 7: an n-ary relationship becomes a relation with n foreign keys plus its own attributes. If all participants are 'many', the primary key is the union of all FKs. Only when one participant has cardinality 1 is its FK left out of the key.",
    "notes": [
      "FK placement only works for 1:N; a ternary fact needs its own relation.",
      null,
      "A key without DrugCode would allow only one drug per physician–patient pair.",
      "Three binary relations are not equivalent to the ternary relationship."
    ]
  },
  {
    "id": "E3-Q20",
    "exam": 3,
    "no": 20,
    "chapter": "3",
    "lo": "L.O.2.2",
    "question": "TERMINAL is a weak entity type of AIRPORT(AirportCode, …) with partial key TermNo, and GATE is a weak entity type of TERMINAL with partial key GateNo. What is the primary key of the relation GATE?",
    "options": [
      "(TermNo, GateNo), with the FK TermNo referencing TERMINAL.",
      "(AirportCode, GateNo), with the FK AirportCode referencing AIRPORT.",
      "(AirportCode, TermNo, GateNo), with the FK (AirportCode, TermNo) referencing TERMINAL.",
      "(GateNo)"
    ],
    "answer": "C",
    "explanation": "Keys propagate along a chain of weak entities: TERMINAL is keyed by (AirportCode, TermNo); GATE takes its owner's whole key and adds its own partial key. The FK to the owner is composite, too. [Question bank: Ch.2 Q.75]",
    "notes": [
      "TermNo is itself only a partial key; TERMINAL's key is (AirportCode, TermNo).",
      "GATE's owner is TERMINAL, so TermNo must be part of the key.",
      null,
      "GateNo is only a partial key: gate 5 exists in many terminals."
    ],
    "qb": "2-75"
  },
  {
    "id": "E3-Q21",
    "exam": 3,
    "no": 21,
    "chapter": "3",
    "lo": "L.O.2.2",
    "question": "In the (min, max) notation PROJECT (1, 1) — CONTROLLED_BY — (0, N) DEPARTMENT: every project is controlled by exactly one department, and a department may control no project. Which mapping is CORRECT?",
    "options": [
      "DEPARTMENT(Dnumber, Dname, Pnumber) with Pnumber allowed to be NULL.",
      "PROJECT(Pnumber, Pname, Dnum) with Dnum a foreign key declared NOT NULL; DEPARTMENT(Dnumber, Dname).",
      "PROJECT(Pnumber, Pname, Dnum) with Dnum allowed to be NULL.",
      "A separate relation CONTROLLED_BY(Pnumber, Dnumber) is required."
    ],
    "answer": "B",
    "explanation": "Read (min, max) beside each entity: PROJECT (1, 1) → each project appears exactly once (N side, total); DEPARTMENT (0, N) → optional, many. So the FK goes into PROJECT, and total participation makes it NOT NULL. [Question bank: Ch.2 Q.77]",
    "notes": [
      "A department controls many projects, so the FK cannot be on the DEPARTMENT side.",
      null,
      "(1, 1) means total participation, so Dnum must be NOT NULL.",
      "Possible but unnecessary for a 1:N relationship; a FK on the N side is the standard mapping."
    ],
    "qb": "2-77"
  },
  {
    "id": "E3-Q22",
    "exam": 3,
    "no": 22,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "In formal Relational Algebra, what is a fundamental property of the Project (π) operation that distinguishes it from the default behavior of SQL SELECT?",
    "options": [
      "Relational algebra projection strictly eliminates duplicate tuples from the resulting relation to preserve mathematical set semantics.",
      "Relational algebra projection always preserves duplicate tuples to compute counts.",
      "Projection can only operate on single numeric columns.",
      "Projection performs an inner join between all referenced tables."
    ],
    "answer": "A",
    "explanation": "Because relational algebra is strictly defined over mathematical sets (which cannot contain duplicate elements), the Project (π) operator strictly eliminates duplicate tuples from the output.",
    "distractors": "{{1}} describes SQL SELECT without DISTINCT. {{2}} and {{3}} are false claims."
  },
  {
    "id": "E3-Q23",
    "exam": 3,
    "no": 23,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "R(Sid, Cid) = {(S1,C1), (S1,C2), (S1,C3), (S2,C1), (S2,C2), (S3,C1), (S3,C3), (S4,C3)} and S(Cid) = {(C1), (C3)}. What is R ÷ S?",
    "options": [
      "{S1, S3}",
      "{S1, S2, S3, S4}",
      "{S1}",
      "{S2, S4}"
    ],
    "answer": "A",
    "explanation": "R ÷ S keeps the Sid values that are paired in R with EVERY Cid in S. S1 has C1 and C3 ✓, S2 lacks C3, S3 has C1 and C3 ✓, S4 lacks C1.",
    "notes": [
      null,
      "Having at least one of the courses is not enough; division needs ALL of them.",
      "S3 also has both C1 and C3; extra values such as C2 for S1 are allowed.",
      "These are exactly the students who are missing one of C1, C3."
    ]
  },
  {
    "id": "E3-Q24",
    "exam": 3,
    "no": 24,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "Consider a Foreign Key constraint defined with ON DELETE SET NULL. What will occur if the referenced primary key record is deleted, but the foreign key column in the child table was defined with the NOT NULL constraint?",
    "options": [
      "The child tuples are automatically deleted via cascading action.",
      "The foreign key column is silently updated to 0 instead of NULL.",
      "The DBMS rejects the deletion of the parent record because setting the foreign key to NULL violates the NOT NULL column constraint.",
      "The NOT NULL constraint is permanently dropped from the child table."
    ],
    "answer": "C",
    "explanation": "If the foreign key column is defined with NOT NULL, attempting to set it to NULL upon deletion of the parent tuple violates the column's NOT NULL integrity constraint, causing the DBMS to reject the deletion.",
    "distractors": "{{0}} would occur under ON DELETE CASCADE. {{1}} and {{3}} describe invalid behaviors."
  },
  {
    "id": "E3-Q25",
    "exam": 3,
    "no": 25,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "Which SQL DDL clause correctly enforces the business constraint that a patient's discharge date must be equal to or later than their admission date?",
    "options": [
      "DEFAULT (DischargeDate >= AdmissionDate)",
      "UNIQUE (DischargeDate, AdmissionDate)",
      "FOREIGN KEY (DischargeDate) REFERENCES AdmissionDate",
      "CHECK (DischargeDate >= AdmissionDate)"
    ],
    "answer": "D",
    "explanation": "The CHECK clause enforces domain and multi-attribute integrity constraints on rows during INSERT and UPDATE operations: `CHECK (DischargeDate >= AdmissionDate)`.",
    "distractors": "{{0}} sets a default value, not a constraint. {{1}} enforces uniqueness. {{2}} is an invalid foreign key syntax."
  },
  {
    "id": "E3-Q26",
    "exam": 3,
    "no": 26,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "In SQL pattern matching, which string matches the predicate HospitalName LIKE '_a%_Clinic'?",
    "options": [
      "'aClinic'",
      "'Central_Hospital'",
      "'St_Mary_Clinic'",
      "'Care_Clinic'"
    ],
    "answer": "D",
    "explanation": "`_` matches exactly one character, `a` matches literal 'a', `%` matches zero or more characters, `_` matches at least one character before 'Clinic'. 'Care_Clinic' matches: 'C' matches `_`, 'a' matches `a`, 're' matches `%`, '_' matches `_`, and 'Clinic' matches 'Clinic'.",
    "distractors": "{{0}} lacks characters before 'a'. {{1}} ends in Hospital. {{2}} has 't' as second character, not 'a'."
  },
  {
    "id": "E3-Q27",
    "exam": 3,
    "no": 27,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "A table PHYSICIAN has 10 rows. The column Specialty has values: 'Cardiology', 'Pediatrics', 'Cardiology', NULL, 'Neurology', NULL, 'Pediatrics', 'Oncology', 'Cardiology', 'Surgery'. What are the results of COUNT(*) and COUNT(DISTINCT Specialty)?",
    "options": [
      "10 and 5",
      "8 and 5",
      "10 and 6 (counting NULL as a distinct specialty).",
      "8 and 6"
    ],
    "answer": "A",
    "explanation": "`COUNT(*)` counts all 10 rows in the table. `COUNT(DISTINCT Specialty)` ignores NULL values and counts only unique non-null values: Cardiology, Pediatrics, Neurology, Oncology, Surgery = 5 distinct values.",
    "distractors": "{{1}} counts non-null rows instead of all rows for COUNT(*). {{2}} and {{3}} incorrectly count NULL as a distinct specialty."
  },
  {
    "id": "E3-Q28",
    "exam": 3,
    "no": 28,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "What is the evaluation of the predicate: Salary >= ALL (SELECT Salary FROM EMPLOYEE WHERE DeptNo = 99) if Department 99 currently has no employees (subquery returns an empty set)?",
    "options": [
      "FALSE",
      "TRUE (vacuously true, because there exists no element in the empty set to violate the condition).",
      "UNKNOWN",
      "NULL"
    ],
    "answer": "B",
    "explanation": "The condition `v >= ALL (empty set)` is vacuously true because there are no elements in the empty set that can violate the condition. Standard SQL defines `> ALL (empty)` as TRUE.",
    "distractors": "{{0}}, {{2}} and {{3}} confuse empty set quantifications with UNKNOWN or FALSE."
  },
  {
    "id": "E3-Q29",
    "exam": 3,
    "no": 29,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "Relation WARD has 4 rows. Relation PATIENT has 10 rows, but only 7 patients are assigned to wards (3 patients have WardNo = NULL). How many rows are returned by: SELECT * FROM WARD RIGHT OUTER JOIN PATIENT ON WARD.WardNo = PATIENT.WardNo;?",
    "options": [
      "4 rows",
      "10 rows (all 10 patient rows are preserved, with NULLs for WARD attributes on the 3 unassigned patients).",
      "7 rows",
      "14 rows"
    ],
    "answer": "B",
    "explanation": "A RIGHT OUTER JOIN preserves all rows from the right-hand table (PATIENT = 10 rows). The 7 patients assigned to wards match their WARD attributes; the 3 unassigned patients are padded with NULLs for WARD attributes. Total rows = 10.",
    "distractors": "{{0}} only counts WARD rows. {{2}} is the count of an INNER JOIN. {{3}} is an unconstrained Cartesian product."
  },
  {
    "id": "E3-Q30",
    "exam": 3,
    "no": 30,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "Which of the following SQL Views is theoretically and practically Updatable (supports direct INSERT, UPDATE, and DELETE statements)?",
    "options": [
      "A view defined with GROUP BY DeptNo and AVG(Salary).",
      "A view defined using the UNION ALL operator combining two different tables.",
      "A view performing an Outer Join across three tables without keys.",
      "A view defined on a single base table that includes the primary key and contains no aggregate functions, DISTINCT, or GROUP BY clauses."
    ],
    "answer": "D",
    "explanation": "A view is updatable if it is defined on a single base table, includes the primary key, and contains no aggregate functions, GROUP BY, DISTINCT, or set operations, ensuring a 1-to-1 mapping back to base table rows.",
    "distractors": "{{0}}, {{1}} and {{2}} describe complex views that cannot be unambiguously translated into base table updates."
  },
  {
    "id": "E3-Q31",
    "exam": 3,
    "no": 31,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "In Oracle PL/SQL, what causes the notorious Mutating Table Error (ORA-04091) during trigger execution?",
    "options": [
      "Defining a trigger on a view that has no primary key.",
      "Referencing the :NEW qualifier inside a BEFORE DELETE trigger.",
      "A row-level trigger (FOR EACH ROW) attempting to query or modify the exact same table that is currently undergoing the triggering DML statement.",
      "Declaring more than 10 cursor variables inside a single stored procedure."
    ],
    "answer": "C",
    "explanation": "A mutating table error occurs when a row-level trigger (FOR EACH ROW) attempts to read from or write to the same table that is currently undergoing the triggering DML statement, which Oracle forbids to preserve read consistency.",
    "distractors": "{{0}}, {{1}} and {{3}} are standard PL/SQL operations that do not raise ORA-04091."
  },
  {
    "id": "E3-Q32",
    "exam": 3,
    "no": 32,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "EMPLOYEE has 6 rows whose Dno values are 1, 1, 2, NULL, NULL, 2. How many rows does `SELECT Dno, COUNT(*) FROM EMPLOYEE GROUP BY Dno;` return?",
    "options": [
      "3 rows: Dno = 1, Dno = 2 and one group for NULL (with count 2).",
      "4 rows, because each NULL forms a separate group.",
      "2 rows, because tuples with a NULL grouping value are discarded.",
      "6 rows, one for each tuple."
    ],
    "answer": "A",
    "explanation": "Although NULL ≠ NULL in comparisons, GROUP BY puts all tuples with NULL in the grouping attribute into a single separate group.",
    "notes": [
      null,
      "All NULLs of the grouping attribute go into ONE group.",
      "They are not discarded; they form their own group.",
      "GROUP BY produces one row per distinct grouping value."
    ]
  },
  {
    "id": "E3-Q33",
    "exam": 3,
    "no": 33,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "What does the following query return?",
    "code": "SELECT Fname, Lname FROM EMPLOYEE E\nWHERE NOT EXISTS (\n   (SELECT Pnumber FROM PROJECT WHERE Dnum = 5)\n   MINUS\n   (SELECT Pno FROM WORKS_ON WHERE Essn = E.Ssn) );",
    "options": [
      "The employees who work on at least one project of department 5.",
      "The employees who work only on projects of department 5 and on no other project.",
      "The employees who work on no project of department 5.",
      "The employees who work on ALL projects controlled by department 5."
    ],
    "answer": "D",
    "explanation": "For each employee E the inner MINUS computes the department-5 projects that E does not work on. NOT EXISTS keeps E exactly when that set is empty, i.e. E works on every such project. This is SQL division using set difference (method 1 in the handbook).",
    "notes": [
      "That would be an IN/EXISTS (semi-join) query.",
      "Extra projects outside department 5 do not matter.",
      "The NOT EXISTS applies to the set of department-5 projects that the employee does NOT work on.",
      null
    ]
  },
  {
    "id": "E3-Q34",
    "exam": 3,
    "no": 34,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "Using the data below, what does this query return? `SELECT E.Fname, D.Dname FROM EMPLOYEE E FULL OUTER JOIN DEPARTMENT D ON E.Dno = D.Dnumber WHERE E.EID IS NULL OR D.Dnumber IS NULL;`",
    "code": "EMPLOYEE(EID, Fname, Dno)     DEPARTMENT(Dnumber, Dname)\n(1, An,   10)                 (10, HR)\n(2, Binh, 20)                 (30, IT)\n(3, Chi,  NULL)\n(4, Dung, 10)",
    "options": [
      "(An, HR) and (Dung, HR).",
      "(NULL, IT) only.",
      "(Binh, NULL), (Chi, NULL) and (NULL, IT).",
      "(Binh, NULL) and (Chi, NULL) only."
    ],
    "answer": "C",
    "explanation": "FULL OUTER JOIN keeps unmatched rows of both sides; the WHERE clause removes the matched pairs, leaving the 'orphans' of both tables: Binh (20), Chi (NULL) and department IT. [Question bank: Ch.4 Q.62]",
    "notes": [
      "Those are the matched rows, which the WHERE clause removes.",
      "Unmatched employees are also kept.",
      null,
      "The unmatched department IT is kept by the full join too."
    ],
    "qb": "4-62"
  },
  {
    "id": "E3-Q35",
    "exam": 3,
    "no": 35,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "What is the INTERVAL data type used for?",
    "options": [
      "A variable-length bit string.",
      "The range of valid values allowed for a particular column.",
      "A relative value added to or subtracted from a date/time value.",
      "A continuous range of integer values stored in one column."
    ],
    "answer": "C",
    "explanation": "INTERVAL (YEAR/MONTH or DAY/TIME intervals) specifies a period, e.g. Due_date = Loan_date + INTERVAL '14' DAY. [Question bank: Ch.4 Q.8]",
    "notes": [
      "That is BIT VARYING.",
      "That is a CHECK constraint or a domain.",
      null,
      "That is not a SQL data type."
    ],
    "qb": "4-8"
  },
  {
    "id": "E3-Q36",
    "exam": 3,
    "no": 36,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "What is the role of naming a constraint with the keyword CONSTRAINT, e.g. `CONSTRAINT EMP_FK_DNO FOREIGN KEY (Dno) REFERENCES DEPARTMENT(Dnumber)`?",
    "options": [
      "It is optional; the name identifies the constraint so it can be dropped later.",
      "It makes constraint checking faster.",
      "It is mandatory; without a name the DBMS rejects the constraint definition.",
      "It allows one constraint to apply to several tables."
    ],
    "answer": "A",
    "explanation": "Named constraints can later be referenced, e.g. ALTER TABLE EMPLOYEE DROP CONSTRAINT EMP_FK_DNO. [Question bank: Ch.4 Q.16]",
    "notes": [
      null,
      "A name does not change how the constraint is checked.",
      "Constraint names are optional.",
      "That would require an assertion."
    ],
    "qb": "4-16"
  },
  {
    "id": "E3-Q37",
    "exam": 3,
    "no": 37,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "STUDENT(Sid CHAR(5), Name VARCHAR(30), Gpa DECIMAL(3,2)) allows NULL in Name and Gpa. Which INSERT statement is INVALID?",
    "options": [
      "`INSERT INTO STUDENT (Gpa, Sid, Name) VALUES (3.10, 'S03', 'Chi');`",
      "`INSERT INTO STUDENT VALUES ('S04', 'Dung');`",
      "`INSERT INTO STUDENT (Name, Sid) VALUES ('Binh', 'S02');`",
      "`INSERT INTO STUDENT VALUES ('S01', 'An', 3.50);`"
    ],
    "answer": "B",
    "explanation": "Without a column list, INSERT must supply a value for EVERY column, in the order of CREATE TABLE. With a column list, the order may differ and omitted columns receive their DEFAULT or NULL. [Question bank: Ch.4 Q.79]",
    "notes": [
      "Valid: listed columns in any order.",
      null,
      "Columns are listed explicitly, so their order may differ; Gpa becomes NULL.",
      "Values for all columns in table order: valid."
    ],
    "qb": "4-79"
  },
  {
    "id": "E3-Q38",
    "exam": 3,
    "no": 38,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "Which query returns the SECOND-HIGHEST price in PRODUCT(ProdID, Price)?",
    "options": [
      "`SELECT MAX(Price) FROM PRODUCT WHERE Price < MAX(Price);`",
      "`SELECT Price FROM PRODUCT ORDER BY Price DESC;` and take the second row.",
      "`SELECT MAX(Price) FROM PRODUCT WHERE Price < (SELECT MAX(Price) FROM PRODUCT);`",
      "`SELECT MIN(Price) FROM PRODUCT WHERE Price > (SELECT MIN(Price) FROM PRODUCT);`"
    ],
    "answer": "C",
    "explanation": "Take the maximum among prices strictly below the overall maximum. The nested subquery computes the overall maximum first; ties at the top do not matter. [Question bank: Ch.4 Q.138]",
    "notes": [
      "An aggregate cannot appear directly in WHERE.",
      "If the highest price occurs twice, the second row is still the highest price.",
      null,
      "That returns the second-LOWEST price."
    ],
    "qb": "4-138"
  },
  {
    "id": "E3-Q39",
    "exam": 3,
    "no": 39,
    "chapter": "5",
    "lo": "L.O.2.3",
    "question": "Given the relation schema R(A, B, C, D, E) with functional dependencies F = {A → BC, CD → E, B → D}. What is the attribute closure {A}+ under F?",
    "options": [
      "{A, B, C}",
      "{A, B, C, D, E} = R (meaning A is a Candidate Key).",
      "{A, B, C, D}",
      "{A, D, E}"
    ],
    "answer": "B",
    "explanation": "Starting with {A}: A -> BC gives {A, B, C}. B -> D gives {A, B, C, D}. CD -> E gives {A, B, C, D, E} = R. Since {A}+ = R, A is a candidate key.",
    "distractors": "{{0}}, {{2}} and {{3}} stop the closure computation prematurely before applying all applicable dependencies."
  },
  {
    "id": "E3-Q40",
    "exam": 3,
    "no": 40,
    "chapter": "5",
    "lo": "L.O.2.3",
    "question": "F = {A → BC, B → C, AB → D}. Which set is a minimal cover of F?",
    "options": [
      "{A → B, B → C, AB → D}",
      "{A → B, B → C, A → D}",
      "{A → B, A → C, B → C, AB → D}",
      "{A → BCD}"
    ],
    "answer": "B",
    "explanation": "Step 1: A → B, A → C, B → C, AB → D. Step 2: in AB → D, A<sup>+</sup> already contains B, so replace it by A → D. Step 3: A → C follows from A → B and B → C, so remove it. Result {A → B, B → C, A → D}.",
    "notes": [
      "B is extraneous in AB → D, since A → B already holds.",
      null,
      "Only the right-hand sides were split; A → C is redundant and B is extraneous in AB → D.",
      "A minimal cover needs single attributes on the right-hand side, and B → C was lost."
    ]
  },
  {
    "id": "E3-Q41",
    "exam": 3,
    "no": 41,
    "chapter": "5",
    "lo": "L.O.2.3",
    "question": "When several attributes are needed TOGETHER to determine another attribute (e.g. {StuID, CourseID} → Grade), what is that combination called?",
    "options": [
      "A superkey.",
      "A composite determinant.",
      "A multivalued attribute.",
      "A prime attribute."
    ],
    "answer": "B",
    "explanation": "The determinant is the left-hand side of an FD. If it has more than one attribute it is a composite determinant; full functional dependency asks whether all its attributes are needed. [Question bank: Ch.5 Q.19]",
    "notes": [
      "A superkey determines ALL attributes of the relation.",
      null,
      "That is an ER concept.",
      "A prime attribute is a single attribute belonging to some candidate key."
    ],
    "qb": "5-19"
  },
  {
    "id": "E3-Q42",
    "exam": 3,
    "no": 42,
    "chapter": "5",
    "lo": "L.O.2.3",
    "question": "A relation R is in 1NF and ALL of its candidate keys consist of a single attribute. Which statement is guaranteed?",
    "options": [
      "R is in 2NF.",
      "R is in BCNF.",
      "R is in 3NF.",
      "R has no functional dependencies other than those from its keys."
    ],
    "answer": "A",
    "explanation": "A partial dependency needs a proper subset of a composite key. With only single-attribute keys no proper (non-empty) subset exists, so 2NF holds automatically (exam trap 9).",
    "notes": [
      null,
      "A non-key attribute may still determine another attribute.",
      "Transitive dependencies among non-prime attributes may still exist.",
      "Nothing prevents other FDs such as Dnumber → Dname."
    ]
  },
  {
    "id": "E3-Q43",
    "exam": 3,
    "no": 43,
    "chapter": "5",
    "lo": "L.O.2.3",
    "question": "R(A, B, C) with F = {A → B, B → C} is decomposed into R1(A, B) and R2(A, C). Which statement is CORRECT?",
    "options": [
      "The decomposition is lossless, but it does not preserve the dependency B → C.",
      "It is lossy and loses every dependency.",
      "It is lossless and preserves every dependency of F.",
      "It is lossy, because R1 ∩ R2 = {A} is not a key of either relation."
    ],
    "answer": "A",
    "explanation": "Dependency preservation: (π<sub>R1</sub>(F) ∪ … ∪ π<sub>Rn</sub>(F))<sup>+</sup> = F<sup>+</sup>. Here B and C never appear together, so B → C cannot be checked without a join. Losslessness and dependency preservation are independent properties.",
    "notes": [
      null,
      "A → B is preserved in R1 and A → C (implied) in R2.",
      "From the projections {A → B} and {A → C} one cannot derive B → C.",
      "A → B, so A is a key of R1 and the NJB test is satisfied."
    ]
  },
  {
    "id": "E3-Q44",
    "exam": 3,
    "no": 44,
    "chapter": "5",
    "lo": "L.O.2.3",
    "question": "R(A, B, C, D) has F = {A → B, B → C}; its only key is AD. Applying the BCNF decomposition algorithm and handling the violation B → C first, which final schema is obtained?",
    "options": [
      "R1(A, B, C), R2(A, D)",
      "R1(B, C), R2(A, B), R3(A, D)",
      "R1(B, C), R2(A, B, D)",
      "R1(A, B), R2(B, C), R3(C, D)"
    ],
    "answer": "B",
    "explanation": "Split on B → C: R1(B, C) and R2(A, B, D). In R2, A → B violates BCNF (key AD), split again: R2a(A, B), R2b(A, D). Each split is lossless because the common attribute is a key of one part.",
    "notes": [
      "R1 is not in BCNF: B → C holds in it but B is not a superkey of R1.",
      null,
      "R2 still violates BCNF because of A → B (A is not a superkey of R2).",
      "R3(C, D) does not keep a key of R and the result is lossy."
    ]
  },
  {
    "id": "E3-Q45",
    "exam": 3,
    "no": 45,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "Records of R = 300 bytes are stored in blocks of B = 2,048 bytes using an UNSPANNED organization. What are the blocking factor and the unused space in each block?",
    "options": [
      "bfr = 6.83 records per block and no unused space.",
      "bfr = 7 records per block and no unused space.",
      "bfr = 6 records per block and no unused space, since unspanned records always fill a block exactly.",
      "bfr = 6 records per block and 248 unused bytes per block."
    ],
    "answer": "D",
    "explanation": "bfr = ⌊B / R⌋ = ⌊2,048 / 300⌋ = 6; wasted space = B − bfr·R = 2,048 − 1,800 = 248 bytes. A spanned organization would use those bytes by letting a record continue in the next block.",
    "notes": [
      "bfr must be an integer (floor) in an unspanned file.",
      "7 × 300 = 2,100 > 2,048, so the 7th record does not fit.",
      "Unspanned organization wastes the leftover B − bfr·R bytes.",
      null
    ]
  },
  {
    "id": "E3-Q46",
    "exam": 3,
    "no": 46,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "Which single-level index is necessarily DENSE (one index entry for every record of the data file)?",
    "options": [
      "The second level of a multilevel index.",
      "A primary index.",
      "A secondary index on a key field.",
      "A clustering index."
    ],
    "answer": "C",
    "explanation": "Dense: an entry for every search-key value/record; sparse: entries for only some values (block anchors). Primary and clustering indexes are sparse; a secondary index on a key field must be dense because the file is not ordered on that field (exam trap 2).",
    "notes": [
      "Higher levels index the blocks of the level below and are sparse.",
      "A primary index is sparse: one entry per data block (r<sub>i</sub> = b).",
      null,
      "A clustering index is sparse: one entry per distinct value."
    ]
  },
  {
    "id": "E3-Q47",
    "exam": 3,
    "no": 47,
    "chapter": "7",
    "lo": "L.O.3.3",
    "question": "In a multilevel relation SHIP, a Secret user sees the tuple ('Avenger', Objective = 'Spying') while an Unclassified user sees ('Avenger', Objective = 'Training'). Both tuples have the same apparent key 'Avenger'. What is this phenomenon?",
    "options": [
      "A violation of multilevel entity integrity, so the DBMS must reject the second tuple.",
      "A tracker attack on a statistical database.",
      "A covert channel created by a Trojan horse.",
      "Polyinstantiation."
    ],
    "answer": "D",
    "explanation": "Refusing the Unclassified insert would itself leak that a Secret 'Avenger' tuple exists. Polyinstantiation therefore keeps one tuple per level; uniqueness is on (apparent key, key classification).",
    "notes": [
      "MAC deliberately allows this to avoid revealing the higher-level data.",
      "A tracker attack infers individual values from aggregate queries.",
      "A covert channel is an indirect signalling path, not duplicate tuples.",
      null
    ]
  },
  {
    "id": "E3-Q48",
    "exam": 3,
    "no": 48,
    "chapter": "7",
    "lo": "L.O.3.3",
    "question": "Under Discretionary Access Control (DAC), User A grants SELECT on table PATIENT to User B WITH GRANT OPTION. User B then grants SELECT to User C. What happens if User A subsequently executes: REVOKE SELECT ON PATIENT FROM B RESTRICT;?",
    "options": [
      "The REVOKE statement fails and is rejected by the DBMS because dependent privileges exist (User C holds the privilege granted by B).",
      "Both B and C immediately lose their privileges.",
      "User B loses the privilege, but User C retains it.",
      "User A's ownership of table PATIENT is revoked."
    ],
    "answer": "A",
    "explanation": "When RESTRICT is specified in a REVOKE command, the command will fail and abort if there are any dependent privileges held by other users (cascading grantees like User C).",
    "distractors": "{{1}} describes REVOKE CASCADE. {{2}} violates authorization propagation rules. {{3}} is false."
  },
  {
    "id": "E3-Q49",
    "exam": 3,
    "no": 49,
    "chapter": "7",
    "lo": "L.O.3.3",
    "question": "In Role-Based Access Control (RBAC), what does a Role Hierarchy signify?",
    "options": [
      "Roles must be assigned strictly based on alphabetical order.",
      "Users can only be assigned to one role per database instance.",
      "Roles are permanently deleted upon user logout.",
      "Senior roles automatically inherit all permissions authorized to their junior roles in the hierarchy (e.g., Clinical Director inherits Senior Physician permissions)."
    ],
    "answer": "D",
    "explanation": "In a Role Hierarchy, senior roles inherit all permissions authorized to their junior roles (e.g., a Clinical Director automatically has all access rights of a Senior Physician).",
    "distractors": "{{0}}, {{1}} and {{2}} are false claims about RBAC mechanisms."
  },
  {
    "id": "E3-Q50",
    "exam": 3,
    "no": 50,
    "chapter": "7",
    "lo": "L.O.3.3",
    "question": "In statistical database security, how does an attacker execute a Tracker Attack to compromise individual confidentiality?",
    "options": [
      "By injecting malicious SQL syntax into login forms.",
      "By intercepting unencrypted TCP packets over the local network.",
      "By deleting the transaction log files from the server.",
      "By utilizing an admissible query set T (the tracker) and its complement to algebraically reconstruct and extract the exact private data of an individual, bypassing query size restrictions."
    ],
    "answer": "D",
    "explanation": "A Tracker Attack utilizes an admissible tracker query set T and its complement to algebraically reconstruct and extract the exact private data of an individual, bypassing query size restrictions.",
    "distractors": "{{0}} describes SQL Injection. {{1}} describes network eavesdropping. {{2}} describes system sabotage."
  },
  {
    "id": "E4-Q1",
    "exam": 4,
    "no": 1,
    "chapter": "1",
    "lo": "L.O.1.1",
    "question": "Which list gives the main functions that a DBMS performs on a database?",
    "options": [
      "Compiling, linking, debugging and deploying application programs.",
      "Defining, constructing, manipulating and sharing the database among many users and applications.",
      "Drawing ER diagrams, normalizing relations, creating indexes and printing reports.",
      "Encrypting, compressing, backing up and deleting operating-system files."
    ],
    "answer": "B",
    "explanation": "A DBMS is general-purpose software that lets users define (specify types, structures, constraints), construct (store the data), manipulate (query, update) and share a database; it also protects and maintains it over time (memory aid in the handbook: Đ-X-T-C).",
    "notes": [
      "These are tasks of programming tools, not of the DBMS.",
      null,
      "These are design and administration activities, not the definition of a DBMS.",
      "A DBMS manages databases, not arbitrary OS files."
    ]
  },
  {
    "id": "E4-Q2",
    "exam": 4,
    "no": 2,
    "chapter": "1",
    "lo": "L.O.1.1",
    "question": "Who is responsible for identifying the data to be stored and choosing suitable structures to represent them, communicating with future users before the database is implemented?",
    "options": [
      "The database administrator (DBA).",
      "Database designers.",
      "DBMS system designers and implementers.",
      "Application programmers."
    ],
    "answer": "B",
    "explanation": "Database designers produce the conceptual and logical schemas from user requirements. The DBA administers the resulting database; application programmers code transactions; DBMS implementers and tool developers work behind the scene.",
    "notes": [
      "The DBA authorizes access, monitors performance and acquires resources for an existing database.",
      null,
      "They build the DBMS software modules themselves, not a particular database.",
      "They write the programs (with embedded DML) that implement canned transactions."
    ]
  },
  {
    "id": "E4-Q3",
    "exam": 4,
    "no": 3,
    "chapter": "1",
    "lo": "L.O.1.1",
    "question": "In the ANSI/SPARC three-schema architecture, which schema describes the structure of the WHOLE database for the community of users – entity types, data types, relationships, constraints, user operations – while hiding the details of physical storage?",
    "options": [
      "The schema of the operating system's file manager.",
      "The internal schema.",
      "The conceptual schema.",
      "An external schema."
    ],
    "answer": "C",
    "explanation": "External level = user views; conceptual level = the whole database for the community of users, independent of storage; internal level = physical storage structures and access paths. The DBA and designers are the main users of the conceptual schema.",
    "notes": [
      "The OS file system is outside the three-schema architecture.",
      "The internal schema describes physical storage: file organisation, record formats, indexes.",
      null,
      "An external schema describes only the part of the database that one user group sees."
    ]
  },
  {
    "id": "E4-Q4",
    "exam": 4,
    "no": 4,
    "chapter": "1",
    "lo": "L.O.1.3",
    "question": "What role do the mappings between the levels of the three-schema architecture play?",
    "options": [
      "They are needed only when a database is spread over several disks.",
      "They are written by hand inside each application program.",
      "They give every level its own physical copy of the data.",
      "They translate requests and results between the levels; the data exist only at the internal level."
    ],
    "answer": "D",
    "explanation": "External → (external/conceptual mapping) → conceptual → (conceptual/internal mapping) → internal → disk blocks. When a schema changes, only the corresponding mapping in the catalog is updated, which is exactly how data independence is achieved.",
    "notes": [
      "They are needed for every request, independent of the hardware.",
      "Mappings are kept in the DBMS catalog; that is what makes data independence possible.",
      "Only the internal level holds the stored data; the other schemas are descriptions.",
      null
    ]
  },
  {
    "id": "E4-Q5",
    "exam": 4,
    "no": 5,
    "chapter": "1",
    "lo": "L.O.1.3",
    "question": "Which DBMS component extracts the DML commands embedded in a host-language program (Java, C, …) and sends them to the DML compiler?",
    "options": [
      "The stored data manager.",
      "The DDL compiler.",
      "The precompiler.",
      "The query optimizer."
    ],
    "answer": "C",
    "explanation": "Embedded DML statements are pulled out by the precompiler and compiled by the DML compiler into object code; the rest of the program is compiled by the host-language compiler, and the two parts are linked into a canned transaction executed by the runtime database processor.",
    "notes": [
      "It moves blocks between disk and the buffer cache through the OS.",
      "It processes schema definitions and stores the meta-data in the catalog.",
      null,
      "It chooses an efficient execution plan for a query."
    ]
  },
  {
    "id": "E4-Q6",
    "exam": 4,
    "no": 6,
    "chapter": "2",
    "lo": "L.O.1.2",
    "question": "What is the value set (domain) of an attribute in the ER model?",
    "options": [
      "The set of entities that currently have a value for the attribute.",
      "The values of the key attribute only.",
      "The values that happen to be stored in the database right now.",
      "The set of values that may be assigned to the attribute, e.g. 16–70 for Age."
    ],
    "answer": "D",
    "explanation": "Each simple attribute is associated with a value set (domain) specifying its possible values; it corresponds to a data type such as INTEGER or a string with a format, and is later mapped to the attribute's domain in the relational schema.",
    "notes": [
      "That is part of the entity set, not the value set.",
      "Every simple attribute has a value set, not just keys.",
      "The value set is defined in the schema, independent of the current state.",
      null
    ]
  },
  {
    "id": "E4-Q7",
    "exam": 4,
    "no": 7,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "Refer to FIGURE 1. In the identifying relationship STOCKED, PRODUCT has (0, N) and ITEM_STOCK has (1, 1) with a double line. Which statement is CORRECT?",
    "image": "/images/csdl/E4F1.png",
    "imageCaption": "Figure 1 – E-Commerce Supply Chain ERD",
    "options": [
      "PRODUCT must also participate totally, because an owner always needs at least one weak entity.",
      "ITEM_STOCK may exist without a product, because its minimum is 1.",
      "ITEM_STOCK participates totally, while the owner PRODUCT may participate partially.",
      "STOCKED is an M:N relationship, because ITEM_STOCK is weak."
    ],
    "answer": "C",
    "explanation": "A weak entity always has total participation in its identifying relationship (existence dependency). Nothing forces the owner to have weak entities: here a product can have zero item-stock records.",
    "notes": [
      "Only the weak entity's participation must be total.",
      "min = 1 means every ITEM_STOCK must participate.",
      null,
      "The max values are N and 1, so STOCKED is 1:N."
    ]
  },
  {
    "id": "E4-Q8",
    "exam": 4,
    "no": 8,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "In Figure 1, relationship OFFERS connects SUPPLIER and PRODUCT. Based on the structural constraints (1, N) at SUPPLIER and (0, M) at PRODUCT, what is the correct semantic interpretation?",
    "image": "/images/csdl/E4F1.png",
    "imageCaption": "Figure 1 – E-Commerce Supply Chain ERD",
    "options": [
      "Every product must be offered by at least one supplier, and suppliers can offer at most one product.",
      "A supplier must offer at least one product (total participation), while a product may exist in the catalog without being offered by any supplier (partial participation).",
      "Both entities have total participation in a 1:1 relationship.",
      "A product can be offered by at most one supplier due to exclusive licensing."
    ],
    "answer": "B",
    "explanation": "(1, N) at SUPPLIER indicates total participation with at least one product offered; (0, M) at PRODUCT indicates partial participation (products may exist without suppliers).",
    "distractors": "{{0}} reverses participation constraints; {{2}} claims 1:1; {{3}} contradicts the (0, M) cardinality."
  },
  {
    "id": "E4-Q9",
    "exam": 4,
    "no": 9,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "Refer to FIGURE 1. ShelfNo is an attribute of the 1:N relationship STORED_IN. Which statement is CORRECT?",
    "image": "/images/csdl/E4F1.png",
    "imageCaption": "Figure 1 – E-Commerce Supply Chain ERD",
    "options": [
      "ShelfNo can be moved to ITEM_STOCK, the N side.",
      "ShelfNo is the key attribute of STORED_IN.",
      "ShelfNo can be moved to WAREHOUSE without changing its meaning.",
      "ShelfNo must stay on STORED_IN, as attributes of every relationship type must."
    ],
    "answer": "A",
    "explanation": "Attributes of 1:1 or 1:N relationships can migrate to a participating entity type – for 1:N, to the N side, because each N-side entity takes part at most once. Attributes of M:N relationships must stay on the relationship (exam trap 8).",
    "notes": [
      null,
      "Relationships have no key attributes of their own.",
      "A warehouse holds many items, each on its own shelf, so the value is not determined by the warehouse.",
      "Only attributes of M:N relationships must stay on the relationship."
    ]
  },
  {
    "id": "E4-Q10",
    "exam": 4,
    "no": 10,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "Each employee may have several dependents; for each dependent we record Name, BirthDate and Relationship, and dependents also take part in a relationship COVERED_BY with INSURANCE_PLAN. How should DEPENDENT be modelled?",
    "options": [
      "As a derived attribute of EMPLOYEE.",
      "As a weak entity type owned by EMPLOYEE (partial key Name), because it has several attributes and its own relationships.",
      "As a multivalued composite attribute {Dependent(Name, BirthDate, Relationship)} of EMPLOYEE.",
      "As a strong entity type with Name as its key."
    ],
    "answer": "B",
    "explanation": "A multivalued attribute with a rich structure, or one that must participate in relationships, should be promoted to a weak entity type identified through its owner (exam trap 9 of the ER chapter).",
    "notes": [
      "The data are stored facts, not computed values.",
      null,
      "An attribute cannot take part in a relationship such as COVERED_BY.",
      "Different employees can have dependents with the same name; Name alone is not unique."
    ]
  },
  {
    "id": "E4-Q11",
    "exam": 4,
    "no": 11,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "Entity types INSTRUCTOR, COURSE and TEXT exist. We must record which textbook each instructor uses for each particular course he or she teaches. How should ADOPTS be designed?",
    "options": [
      "As a ternary relationship ADOPTS(INSTRUCTOR, COURSE, TEXT).",
      "As a binary relationship between COURSE and TEXT.",
      "As a binary relationship between INSTRUCTOR and TEXT.",
      "As a single-valued attribute Text of INSTRUCTOR."
    ],
    "answer": "A",
    "explanation": "The choice of a textbook depends on the instructor AND the course at the same time, so the fact is a triple. Binary relationships would lose the combination (textbook exercise 3.25).",
    "notes": [
      null,
      "It would not say which instructor chose the text.",
      "It would not say for which course the instructor adopted the text.",
      "An instructor teaching several courses may use different texts."
    ]
  },
  {
    "id": "E4-Q12",
    "exam": 4,
    "no": 12,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "In Chen notation, A (1) — R — (N) B with partial participation on both sides. Which statement is TRUE?",
    "options": [
      "Each B entity participates in at most one instance of R.",
      "Each entity of B may take part in many instances of R.",
      "Entities of both A and B take part in at most one instance of R.",
      "Each entity of A takes part in at most one instance of R."
    ],
    "answer": "A",
    "explanation": "In the Chen cardinality-ratio notation the number written beside an entity type restricts the OTHER side: '1' beside A means every B is related to at most one A (exam trap 10).",
    "notes": [
      null,
      "The N written at B means one A can relate to many B, not the reverse.",
      "That describes a 1:1 relationship.",
      "The 1 written at A says each B relates to at most one A; A itself can relate to many B."
    ]
  },
  {
    "id": "E4-Q13",
    "exam": 4,
    "no": 13,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "Refer to the EER diagram in Figure 2. The circle labeled 'd' connecting superclass AIRLINE_STAFF to subclasses PILOT and CABIN_CREW with a single line indicates:",
    "image": "/images/csdl/E4F2.png",
    "imageCaption": "Figure 2 – Airline Staff EERD (specialization lattice)",
    "options": [
      "Disjoint and Partial specialization (an airline staff member can be at most one subclass, and some staff are neither pilots nor cabin crew).",
      "Overlapping and Total specialization.",
      "Multiple inheritance where PILOT inherits directly from CABIN_CREW.",
      "Category specialization with mandatory surrogate key generation."
    ],
    "answer": "A",
    "explanation": "The circle labeled 'd' indicates Disjointness; the single line connecting AIRLINE_STAFF indicates Partial specialization (some staff are neither pilots nor cabin crew).",
    "distractors": "{{1}} specifies Overlapping and Total; {{2}} specifies multiple inheritance; {{3}} refers to categories."
  },
  {
    "id": "E4-Q14",
    "exam": 4,
    "no": 14,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "Refer to FIGURE 2. FLIGHT_OPS_MANAGER is a subclass of both PILOT and MANAGER. Which statement is TRUE?",
    "image": "/images/csdl/E4F2.png",
    "imageCaption": "Figure 2 – Airline Staff EERD (specialization lattice)",
    "options": [
      "It is a category: each of its entities is either a PILOT or a MANAGER.",
      "It inherits StaffID and Name twice, once through each superclass.",
      "It is a shared subclass in a lattice and inherits AIRLINE_STAFF's attributes only once.",
      "PILOT and MANAGER may have different primary keys."
    ],
    "answer": "C",
    "explanation": "Multiple inheritance: a shared subclass belongs to all its superclasses at once (set intersection). Because both paths come from the same root, the root's attributes are included a single time.",
    "notes": [
      "A shared subclass is an intersection: each entity is both a pilot and a manager.",
      "Single inclusion: an inherited attribute is included only once (exam trap 4).",
      null,
      "Superclasses of a shared subclass must share the same key (here StaffID)."
    ]
  },
  {
    "id": "E4-Q15",
    "exam": 4,
    "no": 15,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "SECRETARY is a subclass of EMPLOYEE, whose key is Ssn. Which statement is TRUE?",
    "options": [
      "SECRETARY may define its own primary key, e.g. TypingID, unrelated to Ssn.",
      "It is the same entity as an EMPLOYEE and inherits Ssn as its key.",
      "A secretary can be stored in SECRETARY without being an EMPLOYEE.",
      "A subclass inherits the attributes of its superclass but not its relationships."
    ],
    "answer": "B",
    "explanation": "Superclass/subclass is an IS-A relationship: a member of the subclass is the same entity as a member of the superclass, just in a specialised role. It inherits all attributes (including the key) and all relationships, and may add local ones.",
    "notes": [
      "A subclass must use the key inherited from its superclass (exam trap 3).",
      null,
      "Every subclass member must also be a member of the superclass (IS-A).",
      "Both attributes and relationships are inherited."
    ]
  },
  {
    "id": "E4-Q16",
    "exam": 4,
    "no": 16,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "Which constraints can an INSERT operation violate in the relational model?",
    "options": [
      "None, because the DBMS checks constraints only at COMMIT.",
      "Only entity integrity.",
      "Only referential integrity.",
      "Domain, key, entity integrity and referential integrity."
    ],
    "answer": "D",
    "explanation": "INSERT may violate domain (wrong value type), key (duplicate key), entity integrity (NULL in the PK) and referential integrity (FK value missing in the parent). DELETE can only violate referential integrity; UPDATE of a PK behaves like delete + insert.",
    "notes": [
      "Constraints are checked when the tuple is inserted.",
      "Key, domain and referential integrity can also be violated.",
      "An insert can also duplicate a key, put NULL in the PK or use an invalid domain value.",
      null
    ]
  },
  {
    "id": "E4-Q17",
    "exam": 4,
    "no": 17,
    "chapter": "3",
    "lo": "L.O.2.2",
    "question": "EMPLOYEE has the composite attribute Name(Fname, Minit, Lname). How is it mapped in Step 1 of the ER-to-relational algorithm?",
    "options": [
      "As the simple columns Fname, Minit and Lname.",
      "It is omitted, because composite attributes cannot be mapped.",
      "As a separate relation NAME(Ssn, Fname, Minit, Lname).",
      "As one column Name holding the concatenated string."
    ],
    "answer": "A",
    "explanation": "Step 1: for each strong entity type, create a relation with all its simple attributes; composite attributes contribute their simple components. One key is chosen as primary key; other keys become UNIQUE.",
    "notes": [
      null,
      "All simple components are kept.",
      "A separate relation is used for multivalued, not composite, attributes.",
      "Only the simple components are included so that each can be queried."
    ]
  },
  {
    "id": "E4-Q18",
    "exam": 4,
    "no": 18,
    "chapter": "3",
    "lo": "L.O.2.2",
    "question": "VEHICLE(Vehicle_id, Price) is specialized into CAR(Max_speed) and TRUCK(Tonnage). Which schema results from Option 8A?",
    "options": [
      "VEHICLE(Vehicle_id, Price, Is_car, Max_speed, Is_truck, Tonnage).",
      "VEHICLE(Vehicle_id, Price), CAR(Vehicle_id, Max_speed), TRUCK(Vehicle_id, Tonnage).",
      "VEHICLE(Vehicle_id, Price, Vehicle_type, Max_speed, Tonnage).",
      "CAR(Vehicle_id, Price, Max_speed) and TRUCK(Vehicle_id, Price, Tonnage) only."
    ],
    "answer": "B",
    "explanation": "Option 8A creates m + 1 relations: one for the superclass and one per subclass holding the inherited key plus local attributes. It works for any combination of constraints and avoids NULLs, but retrieving all attributes of a subclass needs an EQUIJOIN on the key.",
    "notes": [
      "That is Option 8D (single relation with Boolean flags).",
      null,
      "That is Option 8C (single relation with a type attribute).",
      "That is Option 8B (no superclass relation)."
    ]
  },
  {
    "id": "E4-Q19",
    "exam": 4,
    "no": 19,
    "chapter": "3",
    "lo": "L.O.2.2",
    "question": "A category REGISTERED_VEHICLE is formed from the superclasses CAR and TRUCK, which share the same key Vehicle_id. How should it be mapped (Step 9)?",
    "options": [
      "Reuse Vehicle_id as its primary key; no surrogate is needed.",
      "A category cannot be mapped when its superclasses have the same key.",
      "Its primary key is the composite of the keys of CAR and TRUCK.",
      "A surrogate key must always be created for every category."
    ],
    "answer": "A",
    "explanation": "Step 9: if the defining superclasses have different keys (PERSON/Ssn, BANK/BCode) introduce a surrogate key; if they share the same key, reuse it as the category's key.",
    "notes": [
      null,
      "It can, by reusing that key.",
      "Both keys are the same attribute; composing them makes no sense.",
      "Exam trap 2: a surrogate is only required when the superclasses have different keys."
    ]
  },
  {
    "id": "E4-Q20",
    "exam": 4,
    "no": 20,
    "chapter": "3",
    "lo": "L.O.2.2",
    "question": "Refer to FIGURE 1. Applying the ER-to-relational mapping algorithm (Steps 1–7), how many relations are obtained?",
    "image": "/images/csdl/E4F1.png",
    "imageCaption": "Figure 1 – E-Commerce Supply Chain ERD",
    "options": [
      "5 relations.",
      "4 relations.",
      "6 relations.",
      "7 relations."
    ],
    "answer": "C",
    "explanation": "SUPPLIER and PRODUCT (Step 1), WAREHOUSE (Step 1), ITEM_STOCK(ProductID, SerialNo, WhID, ShelfNo) (Step 2 + Step 4), OFFERS(SuppID, ProductID, UnitCost) (Step 5) and SUPPLIER_PHONES(SuppID, Phone) (Step 6). STOCKED is the identifying relationship and creates no relation of its own.",
    "notes": [
      "Forgets the separate relation needed for the multivalued attribute Phones (Step 6).",
      "Ignores the M:N relationship OFFERS, which always needs its own relation.",
      null,
      "STORED_IN is 1:N, so it becomes a foreign key (WhID) plus ShelfNo inside ITEM_STOCK, not a relation."
    ]
  },
  {
    "id": "E4-Q21",
    "exam": 4,
    "no": 21,
    "chapter": "3",
    "lo": "L.O.2.2",
    "question": "SUBMISSION is a weak entity type identified through a TERNARY identifying relationship with STUDENT (StudentID) and ASSIGNMENT (AssignID); its partial key is Version. Which statement is TRUE?",
    "options": [
      "The diagram is invalid: an identifying relationship must be binary.",
      "Identifying relationships may have degree > 2; the key of SUBMISSION is (StudentID, AssignID, Version).",
      "SUBMISSION should be modelled as a category.",
      "Version is the primary key of SUBMISSION."
    ],
    "answer": "B",
    "explanation": "A weak entity type can have more than one owner. Its key is formed by the keys of ALL owners plus its own partial key. [Question bank: Ch.2 Q.99]",
    "notes": [
      "A weak entity may have several owners, so its identifying relationship can be ternary.",
      null,
      "A category is a union of superclasses, not a dependent entity.",
      "Version is only a partial key: version 1 exists for many students and assignments."
    ],
    "qb": "2-99"
  },
  {
    "id": "E4-Q22",
    "exam": 4,
    "no": 22,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "Given relations R(A, B) and S(B). Which relational algebra expression finds all values of A that appear in R in combination with EVERY value of B present in S?",
    "options": [
      "R ⋈ S",
      "σB ∈ S(R)",
      "πA(R) - πA(πA(R) × S - R) (Relational Division: R ÷ S)",
      "R ∪ S"
    ],
    "answer": "C",
    "explanation": "Relational Division (R ÷ S) expresses universal quantification ('for all'). Its algebraic formula using basic operators is: π (R) - π ((π (R) × S) - R). A A A",
    "distractors": "{{0}} is a join; {{1}} is a selection; {{3}} is a union."
  },
  {
    "id": "E4-Q23",
    "exam": 4,
    "no": 23,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "We want every department with its number of employees, INCLUDING departments that have no employee. Which algebra expression is correct?",
    "options": [
      "DEPT_EMP ← DEPARTMENT ⋈<sub>Dnumber=Dno</sub> EMPLOYEE; RESULT ← <sub>Dnumber, Dname</sub>ℑ<sub>COUNT Ssn</sub>(DEPT_EMP)",
      "DEPT_EMP ← DEPARTMENT ⟕<sub>Dnumber=Dno</sub> EMPLOYEE; RESULT ← <sub>Dnumber, Dname</sub>ℑ<sub>COUNT Dnumber</sub>(DEPT_EMP)",
      "DEPT_EMP ← DEPARTMENT ⟕<sub>Dnumber=Dno</sub> EMPLOYEE; RESULT ← <sub>Dnumber, Dname</sub>ℑ<sub>COUNT Ssn</sub>(DEPT_EMP)",
      "DEPT_EMP ← EMPLOYEE ⟕<sub>Dno=Dnumber</sub> DEPARTMENT; RESULT ← <sub>Dnumber, Dname</sub>ℑ<sub>COUNT Ssn</sub>(DEPT_EMP)"
    ],
    "answer": "C",
    "explanation": "The left outer join keeps every DEPARTMENT tuple, padding the employee attributes with NULL when there is no match. COUNT Ssn ignores NULLs, so empty departments get 0.",
    "notes": [
      "The inner join drops the departments without employees.",
      "Dnumber is never NULL, so an empty department would be counted as 1.",
      null,
      "This preserves employees, not departments."
    ]
  },
  {
    "id": "E4-Q24",
    "exam": 4,
    "no": 24,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "In SQL Three-Valued Logic (3VL), what is the boolean evaluation of the expression: (NULL = NULL) and (NULL IS NULL) respectively?",
    "options": [
      "TRUE and TRUE",
      "FALSE and TRUE",
      "UNKNOWN and UNKNOWN",
      "UNKNOWN and TRUE"
    ],
    "answer": "D",
    "explanation": "Under SQL 3VL, comparing NULL using '=' yields UNKNOWN (NULL = NULL -> UNKNOWN). Testing with IS NULL yields TRUE (NULL IS NULL -> TRUE).",
    "distractors": "{{0}}, {{1}} and {{2}} misapply 3VL rules."
  },
  {
    "id": "E4-Q25",
    "exam": 4,
    "no": 25,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "Why is NOT EXISTS (SELECT 1 FROM ORDERS WHERE ...) immune to the NULL trap that impairs NOT IN?",
    "options": [
      "Because EXISTS automatically converts NULL values into zero.",
      "Because EXISTS executes exclusively in the physical memory buffer.",
      "Because EXISTS converts outer queries into hash tables.",
      "Because EXISTS evaluates only whether the subquery returns at least one row (TRUE/FALSE); it does not perform value comparisons against the returned columns."
    ],
    "answer": "D",
    "explanation": "EXISTS evaluates to TRUE if the subquery returns at least one row, and FALSE if it returns zero rows; it never performs value comparisons against the returned columns.",
    "distractors": "{{0}}, {{1}} and {{2}} are fabricated explanations."
  },
  {
    "id": "E4-Q26",
    "exam": 4,
    "no": 26,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "What is the operational and performance difference between UNION and UNION ALL in SQL?",
    "options": [
      "UNION preserves duplicate rows, whereas UNION ALL automatically removes them.",
      "UNION operates only on numerical tables, while UNION ALL operates on text.",
      "UNION performs an explicit sorting/hashing pass to eliminate duplicate rows; UNION ALL simply concatenates result sets without deduplication, executing significantly faster.",
      "There is no difference; modern SQL optimizers treat them as identical synonyms."
    ],
    "answer": "C",
    "explanation": "UNION eliminates duplicates via sorting/hashing; UNION ALL simply concatenates result sets without deduplication, executing much faster.",
    "distractors": "{{0}} reverses the behavior; {{1}} and {{3}} are false."
  },
  {
    "id": "E4-Q27",
    "exam": 4,
    "no": 27,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "Which statement about SQL schemas and catalogs is CORRECT?",
    "options": [
      "A foreign key may reference a table in any catalog of the installation.",
      "A schema is a collection of catalogs.",
      "A catalog contains schemas, including INFORMATION_SCHEMA.",
      "INFORMATION_SCHEMA stores the users' application data."
    ],
    "answer": "C",
    "explanation": "CREATE SCHEMA Company AUTHORIZATION JSmith; groups the tables of one application under an owner. A catalog groups schemas; its INFORMATION_SCHEMA holds the data dictionary.",
    "notes": [
      "FKs can only be declared between tables in the same catalog.",
      "It is the other way round: a catalog contains schemas.",
      null,
      "It stores meta-data about tables, columns, keys and privileges."
    ]
  },
  {
    "id": "E4-Q28",
    "exam": 4,
    "no": 28,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "EMPLOYEE has FOREIGN KEY (Dno) REFERENCES DEPARTMENT(Dnumber) ON DELETE SET NULL ON UPDATE CASCADE. Department 5 is renumbered to 50. What happens?",
    "options": [
      "The update is rejected because employees still reference department 5.",
      "Nothing happens to EMPLOYEE, leaving Dno = 5 dangling.",
      "The Dno of those employees is set to NULL.",
      "The Dno of every employee of department 5 is automatically changed to 50."
    ],
    "answer": "D",
    "explanation": "Referential triggered actions are declared separately for ON DELETE and ON UPDATE. ON UPDATE CASCADE propagates a new parent key value to all matching foreign keys.",
    "notes": [
      "That would be ON UPDATE RESTRICT / NO ACTION.",
      "That would violate referential integrity.",
      "SET NULL applies to ON DELETE; the update action here is CASCADE.",
      null
    ]
  },
  {
    "id": "E4-Q29",
    "exam": 4,
    "no": 29,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "Which condition is a valid way to retrieve the employees whose (Pno, Hours) combination also appears for employee '123456789'?",
    "options": [
      "WHERE Pno, Hours IN (SELECT Pno, Hours FROM WORKS_ON WHERE Essn = '123456789')",
      "WHERE Pno IN (SELECT Pno FROM WORKS_ON) AND Hours IN (SELECT Hours FROM WORKS_ON)",
      "WHERE (Pno, Hours) IN (SELECT Pno, Hours FROM WORKS_ON WHERE Essn = '123456789')",
      "WHERE (Pno, Hours) = (SELECT Pno, Hours FROM WORKS_ON WHERE Essn = '123456789')"
    ],
    "answer": "C",
    "explanation": "IN can compare tuples of attributes: (Pno, Hours) IN (subquery returning two columns). This checks the pair as a whole, which separate IN tests cannot do.",
    "notes": [
      "A tuple of attributes must be enclosed in parentheses.",
      "Testing each attribute separately does not check that they occur together in the same tuple.",
      null,
      "= expects a single row; the subquery may return many."
    ]
  },
  {
    "id": "E4-Q30",
    "exam": 4,
    "no": 30,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "A subquery returns no rows. For every outer tuple, what is the value of `Salary > ANY (subquery)`?",
    "options": [
      "A run-time error.",
      "TRUE, so all rows are returned.",
      "FALSE, so no rows satisfy the condition.",
      "UNKNOWN, because the set is empty."
    ],
    "answer": "C",
    "explanation": "> ANY means 'greater than at least one element'. In an empty set no such element exists, so the predicate is FALSE; > ALL over an empty set is vacuously TRUE.",
    "notes": [
      "An empty subquery result is perfectly legal.",
      "That is the behaviour of > ALL on an empty set.",
      null,
      "Quantified comparisons over an empty set give a definite result."
    ]
  },
  {
    "id": "E4-Q31",
    "exam": 4,
    "no": 31,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "The optimiser unnests a query of the form `… WHERE NOT EXISTS (correlated subquery)`. Which operator does it typically use?",
    "options": [
      "A full outer join.",
      "A Cartesian product followed by a selection.",
      "A semi-join (⋉).",
      "An anti-join."
    ],
    "answer": "D",
    "explanation": "Unnesting/decorrelation: EXISTS or IN becomes a semi-join; NOT EXISTS or NOT IN becomes an anti-join. Neither produces duplicate outer rows.",
    "notes": [
      "A full outer join keeps unmatched rows of both sides with NULL padding.",
      "That is the inefficient canonical form the optimiser avoids.",
      "A semi-join implements EXISTS / IN: keep the outer row on the first match.",
      null
    ]
  },
  {
    "id": "E4-Q32",
    "exam": 4,
    "no": 32,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "Which Oracle row trigger is written correctly?",
    "options": [
      "… FOR EACH ROW WHEN (NEW.Salary > 10000) BEGIN NEW.Bonus := 0; END;",
      "… FOR EACH ROW WHEN (NEW.Salary > 10000) BEGIN :NEW.Bonus := 0; END;",
      "… FOR EACH ROW WHEN (:NEW.Salary > 10000) BEGIN NEW.Bonus := 0; END;",
      "… FOR EACH ROW WHEN (:NEW.Salary > 10000) BEGIN :NEW.Bonus := 0; END;"
    ],
    "answer": "B",
    "explanation": "Exam trap 7: write NEW/OLD without a colon in the WHEN condition, and :NEW/:OLD with a colon inside the BEGIN … END body.",
    "notes": [
      "Inside the PL/SQL body the colon is required.",
      null,
      "Both colons are in the wrong places.",
      "Inside the WHEN clause the colon is not allowed."
    ]
  },
  {
    "id": "E4-Q33",
    "exam": 4,
    "no": 33,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "A program opens an explicit cursor and, before executing any FETCH, tests c%NOTFOUND. What does it get?",
    "options": [
      "NULL (not TRUE): %NOTFOUND only becomes meaningful after at least one FETCH.",
      "An error, because %NOTFOUND may only be used after CLOSE.",
      "The number of rows in the result set.",
      "TRUE, because no row has been fetched yet."
    ],
    "answer": "A",
    "explanation": "Correct loop: OPEN c; LOOP FETCH c INTO …; EXIT WHEN c%NOTFOUND; … END LOOP; CLOSE c;  – the test follows the FETCH.",
    "notes": [
      null,
      "It is used while the cursor is open.",
      "That would be a row count, and even %ROWCOUNT counts only fetched rows.",
      "Exam trap 9: it is not TRUE before the first FETCH."
    ]
  },
  {
    "id": "E4-Q34",
    "exam": 4,
    "no": 34,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "What is the purpose of CREATE DOMAIN, e.g. `CREATE DOMAIN D_PHONE AS CHAR(10);`?",
    "options": [
      "To build a virtual table from several base tables.",
      "To restrict which users and roles may access a particular attribute.",
      "To name a reusable data type that many attributes can share.",
      "To create a new database."
    ],
    "answer": "C",
    "explanation": "A domain names a data type (optionally with a CHECK), e.g. CREATE DOMAIN D_NUM AS INTEGER CHECK (D_NUM > 0 AND D_NUM < 21). Changing the domain later changes every attribute that uses it and makes the schema easier to read. [Question bank: Ch.4 Q.10]",
    "notes": [
      "That is CREATE VIEW.",
      "Access is controlled with GRANT/REVOKE.",
      null,
      "That is CREATE DATABASE / CREATE SCHEMA."
    ],
    "qb": "4-10"
  },
  {
    "id": "E4-Q35",
    "exam": 4,
    "no": 35,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "A staff badge code consists of exactly 8 digits and may start with 0. It is not the primary key, must not repeat, and defaults to '00000000'. Which declaration is MOST suitable?",
    "options": [
      "`BadgeCode CHAR(8) DEFAULT '00000000' UNIQUE`",
      "`BadgeCode NUMERIC(8) DEFAULT 0 PRIMARY KEY`",
      "`BadgeCode VARCHAR(8) DEFAULT '00000000' UNIQUE`",
      "`BadgeCode INT DEFAULT 0 UNIQUE`"
    ],
    "answer": "A",
    "explanation": "Codes made of digits that are never used in arithmetic should be stored as fixed-length strings (CHAR(n)) to keep leading zeros. UNIQUE enforces non-repetition for a non-key attribute. [Question bank: Ch.4 Q.13]",
    "notes": [
      null,
      "It is not the primary key, and leading zeros are lost.",
      "The length is fixed, so CHAR(8) fits better than VARCHAR.",
      "A numeric type loses leading zeros and cannot hold '00000000'."
    ],
    "qb": "4-13"
  },
  {
    "id": "E4-Q36",
    "exam": 4,
    "no": 36,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "What happens if a SELECT … FROM … block has NO WHERE clause?",
    "options": [
      "No condition is applied, so every tuple of the FROM relations is selected.",
      "The result is always empty because no condition evaluates to TRUE.",
      "Only the first row is returned.",
      "The statement raises a syntax error because WHERE is mandatory."
    ],
    "answer": "A",
    "explanation": "A missing WHERE clause means no selection condition. With one table, all its rows are returned; with several tables in FROM, all combinations are returned (a Cartesian product). [Question bank: Ch.4 Q.33]",
    "notes": [
      null,
      "Without a condition every row qualifies.",
      "SQL has no such default.",
      "WHERE is optional."
    ],
    "qb": "4-33"
  },
  {
    "id": "E4-Q37",
    "exam": 4,
    "no": 37,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "EMPLOYEE has the column Dno, while DEPARTMENT has Dnumber. How can `EMPLOYEE NATURAL JOIN DEPARTMENT` be made to join on the department number?",
    "options": [
      "Nothing is needed: NATURAL JOIN matches a foreign key to the primary key it references.",
      "Add `ON EMPLOYEE.Dno = DEPARTMENT.Dnumber` after NATURAL JOIN.",
      "NATURAL JOIN cannot be used when the tables have different numbers of columns.",
      "Rename DEPARTMENT's columns in FROM: `DEPARTMENT AS DEPT(Dname, Dno, Mgr_ssn, Mgr_start)`."
    ],
    "answer": "D",
    "explanation": "NATURAL JOIN applies an implicit equijoin on every pair of attributes with the same name and keeps one copy of each. If the names differ, rename them first. [Question bank: Ch.4 Q.63]",
    "notes": [
      "NATURAL JOIN matches attributes with the same NAME.",
      "NATURAL JOIN takes no ON condition.",
      "The number of columns is irrelevant.",
      null
    ],
    "qb": "4-63"
  },
  {
    "id": "E4-Q38",
    "exam": 4,
    "no": 38,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "What does the statement below do?",
    "code": "UPDATE EMPLOYEE\nSET    Salary = Salary * 1.05\nWHERE  Ssn IN (SELECT Super_ssn FROM EMPLOYEE\n               GROUP BY Super_ssn HAVING COUNT(*) >= 3);",
    "options": [
      "Gives a 5% raise to every employee who directly supervises at least three others.",
      "It fails, because a subquery used with IN may not contain GROUP BY or HAVING.",
      "It also raises employees who supervise nobody, because their count is 0.",
      "It gives a 5% raise to every employee who has a supervisor."
    ],
    "answer": "A",
    "explanation": "GROUP BY Super_ssn creates one group per supervisor that actually appears; HAVING COUNT(*) >= 3 keeps supervisors with ≥ 3 direct reports. Their SSNs are matched by Ssn IN (…). The group for Super_ssn = NULL can never match an Ssn. [Question bank: Ch.4 Q.84]",
    "notes": [
      null,
      "GROUP BY/HAVING are allowed in subqueries.",
      "An SSN that never appears in Super_ssn forms no group, so it is never returned.",
      "The subquery returns supervisors' SSNs, not supervisees."
    ],
    "qb": "4-84"
  },
  {
    "id": "E4-Q39",
    "exam": 4,
    "no": 39,
    "chapter": "5",
    "lo": "L.O.2.3",
    "question": "Given this state of R(A, B, C), which functional dependency MAY hold on R (is not contradicted by the data)?",
    "code": " A  | B  | C\n----+----+----\n a1 | b1 | c1\n a1 | b1 | c2\n a2 | b2 | c1\n a3 | b2 | c3",
    "options": [
      "B → A",
      "A → B",
      "A → C",
      "C → B"
    ],
    "answer": "B",
    "explanation": "An FD is a property of the schema's meaning. A single state can only DISPROVE an FD (two tuples agreeing on the left side but not on the right); it can never prove that an FD holds.",
    "notes": [
      "b2 appears with both a2 and a3.",
      null,
      "a1 appears with both c1 and c2.",
      "c1 appears with both b1 and b2."
    ]
  },
  {
    "id": "E4-Q40",
    "exam": 4,
    "no": 40,
    "chapter": "5",
    "lo": "L.O.2.3",
    "question": "The FD A → B holds on R(A, B, C). Which FD is guaranteed to hold as well?",
    "options": [
      "A → C",
      "C → B",
      "AC → B",
      "B → A"
    ],
    "answer": "C",
    "explanation": "Augmenting A → B with C gives AC → BC, and decomposing the right side gives AC → B. Adding attributes on the LEFT keeps an FD valid; reversing it does not.",
    "notes": [
      "Nothing relates A to C.",
      "C alone has no relationship to B.",
      null,
      "FDs are not symmetric (exam trap 7)."
    ]
  },
  {
    "id": "E4-Q41",
    "exam": 4,
    "no": 41,
    "chapter": "5",
    "lo": "L.O.2.3",
    "question": "F = {A → B, B → C, AC → D}. Which statement about the FD AC → D is TRUE?",
    "options": [
      "C is extraneous, so the FD can be replaced by A → D.",
      "A is extraneous, so it can be replaced by C → D.",
      "Neither attribute is extraneous.",
      "Both attributes are extraneous, so ∅ → D."
    ],
    "answer": "A",
    "explanation": "An attribute Y of the left side X is extraneous in X → A if (X − Y)<sup>+</sup> computed with F still contains A. Removing extraneous attributes is step 2 of the minimal-cover algorithm.",
    "notes": [
      null,
      "C<sup>+</sup> = {C} does not contain D.",
      "A alone determines C (through B), so C adds nothing.",
      "Removing A leaves a dependency that does not hold."
    ]
  },
  {
    "id": "E4-Q42",
    "exam": 4,
    "no": 42,
    "chapter": "5",
    "lo": "L.O.2.3",
    "question": "R(A, B, C) has F = {A → B, B → A, A → C}. What is the highest normal form of R?",
    "options": [
      "3NF but not BCNF.",
      "BCNF.",
      "1NF only.",
      "2NF only."
    ],
    "answer": "B",
    "explanation": "Candidate keys: A (A → B, A → C) and B (B → A → C). Every non-trivial FD has a superkey on its left side, so R is in BCNF. Having several keys does not by itself break BCNF.",
    "notes": [
      "Every determinant (A, B) is a superkey, so BCNF holds.",
      null,
      "The keys are single attributes, so 2NF is automatic.",
      "There is no partial dependency and no transitive dependency on a key."
    ]
  },
  {
    "id": "E4-Q43",
    "exam": 4,
    "no": 43,
    "chapter": "5",
    "lo": "L.O.2.3",
    "question": "For R(A, B, C, D, E) the minimal cover is G = {A → B, C → D} and the only candidate key is ACE. Step 2 of the 3NF synthesis algorithm creates R1(A, B) and R2(C, D). What must Step 3 do?",
    "options": [
      "Nothing: R1 and R2 are already in 3NF, so the algorithm stops.",
      "Merge R1 and R2 into one relation.",
      "Add R3(E) only, because E appears in no FD.",
      "Add R3(A, C, E), a relation containing a key of R."
    ],
    "answer": "D",
    "explanation": "Algorithm 15.4: (1) minimal cover; (2) one relation per left-hand side; (3) if no relation contains a key of R, add one that does; (4) remove relations contained in others. The result is in 3NF, dependency preserving and lossless.",
    "notes": [
      "Exam trap 6: forgetting Step 3 loses the lossless-join property.",
      "Merging would reintroduce a non-3NF relation.",
      "R3 must contain a whole candidate key, ACE.",
      null
    ]
  },
  {
    "id": "E4-Q44",
    "exam": 4,
    "no": 44,
    "chapter": "5",
    "lo": "L.O.2.3",
    "question": "EMP_PROJ is decomposed into EMP_LOCS(Ename, Plocation) and EMP_PROJ1(Ssn, Pnumber, Hours, Pname, Plocation). Joining them back produces many spurious tuples. What is the cause?",
    "options": [
      "The join attribute Plocation is not a key of either relation.",
      "Hours is a numeric attribute.",
      "Any natural join always produces spurious tuples.",
      "EMP_LOCS contains no functional dependency."
    ],
    "answer": "A",
    "explanation": "Guideline 4: design relations so they can be joined with equality conditions on attributes that are (primary key, foreign key) pairs. Joining on a non-key attribute matches unrelated tuples.",
    "notes": [
      null,
      "Data types have nothing to do with spurious tuples.",
      "A join on matching key/foreign-key attributes produces none.",
      "The issue is the join attribute, not FDs inside EMP_LOCS."
    ]
  },
  {
    "id": "E4-Q45",
    "exam": 4,
    "no": 45,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "A secondary index is built on the non-key field Dno of an unordered EMPLOYEE file. Why is an extra level of indirection usually used?",
    "options": [
      "Because Dno is a key, so the index needs one entry per record.",
      "Because the file must be physically ordered on Dno.",
      "Because a secondary index is always sparse.",
      "Each index entry points to a block of record pointers for that value."
    ],
    "answer": "D",
    "explanation": "For a non-key secondary index the options are duplicate entries, variable-length entries or – most common – one entry per distinct value pointing to a block of record pointers (exam trap 10).",
    "notes": [
      "Dno is a non-key field.",
      "Secondary indexes are built on non-ordering fields.",
      "Secondary indexes are not sparse; the indirection handles repeated values.",
      null
    ]
  },
  {
    "id": "E4-Q46",
    "exam": 4,
    "no": 46,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "For a B+-tree with block size B = 512 bytes, search key V = 9 bytes, tree pointer P = 6 bytes and record pointer P<sub>R</sub> = 7 bytes, what are the internal order p and the leaf order p<sub>leaf</sub>?",
    "options": [
      "p = 34 and p<sub>leaf</sub> = 31.",
      "p = 34 and p<sub>leaf</sub> = 32.",
      "p = 31 and p<sub>leaf</sub> = 34.",
      "p = 56 and p<sub>leaf</sub> = 31."
    ],
    "answer": "A",
    "explanation": "Internal: p·P + (p − 1)·V ≤ B ⇒ p = ⌊(B + V)/(P + V)⌋ = ⌊521/15⌋ = 34. Leaf: p<sub>leaf</sub>·(V + P<sub>R</sub>) + P ≤ B ⇒ p<sub>leaf</sub> = ⌊(512 − 6)/16⌋ = 31.",
    "notes": [
      null,
      "Forgets the next-leaf pointer P that every leaf also stores.",
      "The two formulas have been swapped.",
      "B / V ignores the pointers in internal nodes."
    ]
  },
  {
    "id": "E4-Q47",
    "exam": 4,
    "no": 47,
    "chapter": "7",
    "lo": "L.O.3.3",
    "question": "Which GRANT statement is INVALID in standard SQL?",
    "options": [
      "GRANT SELECT ON EMPLOYEE TO U1 WITH GRANT OPTION;",
      "GRANT UPDATE (Salary) ON EMPLOYEE TO U1;",
      "GRANT INSERT (Ssn, Fname) ON EMPLOYEE TO U1;",
      "GRANT DELETE (Salary) ON EMPLOYEE TO U1;"
    ],
    "answer": "D",
    "explanation": "Only INSERT, UPDATE (and REFERENCES) may name columns; DELETE and SELECT apply to whole tuples of a table or view (exam trap 2). Column-level reading is controlled with views.",
    "notes": [
      "Valid: a table-level privilege that U1 may propagate.",
      "Valid: UPDATE can be restricted to specific columns.",
      "Valid: INSERT can be restricted to specific columns.",
      null
    ]
  },
  {
    "id": "E4-Q48",
    "exam": 4,
    "no": 48,
    "chapter": "7",
    "lo": "L.O.3.3",
    "question": "Why is discretionary access control (DAC) alone vulnerable to Trojan horse attacks?",
    "options": [
      "Because DAC forbids users from granting privileges to others.",
      "Programs run with the user's privileges and may copy readable data anywhere.",
      "Because DAC assigns security labels that the Trojan horse can lower.",
      "Because DAC encrypts data with a key that the Trojan horse can steal."
    ],
    "answer": "B",
    "explanation": "DAC trusts the owner's decisions and the programs run by users. MAC adds system-enforced labels; its *-property (no write-down) blocks the Trojan horse's copy to a lower level.",
    "notes": [
      "DAC lets owners grant privileges freely.",
      null,
      "Labels belong to MAC, which was designed to stop this attack.",
      "DAC is about privileges, not encryption."
    ]
  },
  {
    "id": "E4-Q49",
    "exam": 4,
    "no": 49,
    "chapter": "7",
    "lo": "L.O.3.3",
    "question": "Which rule belongs to multilevel entity integrity in a multilevel relation R(A1, C1, …, An, Cn, TC)?",
    "options": [
      "Apparent-key attributes may carry different classifications in the same tuple.",
      "Apparent-key attributes are non-NULL and share one classification, ≤ that of other attributes.",
      "Non-key attributes must have a classification ≤ that of the apparent key.",
      "TC is the minimum of all attribute classifications."
    ],
    "answer": "B",
    "explanation": "Multilevel entity integrity guarantees that a user who can see any attribute of a tuple can also see its key; otherwise the tuple could not be identified at that level.",
    "notes": [
      "They must share one classification.",
      null,
      "It is ≥, so anyone who sees an attribute can also see the key.",
      "TC is the maximum, TC = max(C1, …, Cn)."
    ]
  },
  {
    "id": "E4-Q50",
    "exam": 4,
    "no": 50,
    "chapter": "7",
    "lo": "L.O.3.3",
    "question": "Alice wants to sign a contract so that anyone can verify it comes from her, and to send Bob a secret file that only Bob can read. Which keys does she use?",
    "options": [
      "She signs with Bob's public key and encrypts with her own private key.",
      "She signs with her public key and encrypts with Bob's private key.",
      "She signs with her private key and encrypts with her own public key.",
      "She signs with her own private key and encrypts the file with Bob's public key."
    ],
    "answer": "D",
    "explanation": "Exam trap 10: encrypting for B uses B's public key (only B's private key decrypts). A digital signature is made with the signer's private key and verified with the signer's public key, giving authenticity, integrity and non-repudiation.",
    "notes": [
      "Anyone could decrypt a file encrypted with Alice's private key, using her public key.",
      "Alice never has Bob's private key, and a public key cannot create a signature.",
      "Only Alice could then decrypt the file.",
      null
    ]
  },
  {
    "id": "E5-Q1",
    "exam": 5,
    "no": 1,
    "chapter": "1",
    "lo": "L.O.1.1",
    "question": "Two booking clerks try to sell the last seat at the same moment, and the DBMS makes each transaction behave as if it ran alone. Separately, a money transfer either completes entirely or has no effect at all. Which transaction properties are illustrated, respectively?",
    "options": [
      "Redundancy control, then concurrency.",
      "Isolation, then atomicity.",
      "Durability, then consistency.",
      "Atomicity, then isolation."
    ],
    "answer": "B",
    "explanation": "Sharing data among many users requires concurrency control and transaction processing (OLTP). Isolation: each transaction appears to run alone; atomicity: all or nothing. Both belong to the ACID properties guaranteed by the DBMS.",
    "notes": [
      "These are not transaction (ACID) properties.",
      null,
      "Durability = committed results survive failures; neither situation is about that.",
      "The two properties are swapped."
    ]
  },
  {
    "id": "E5-Q2",
    "exam": 5,
    "no": 2,
    "chapter": "1",
    "lo": "L.O.1.1",
    "question": "Which group of people works 'behind the scene': they build and keep running the DBMS environment, but are not interested in the content of the database itself?",
    "options": [
      "Database administrators.",
      "DBMS implementers, tool developers and operators.",
      "Parametric end users.",
      "Database designers."
    ],
    "answer": "B",
    "explanation": "Actors on the scene: DBA, database designers, end users, application programmers. Workers behind the scene: implementers of DBMS modules (optimizer, buffer manager…), tool developers (CASE tools, performance monitors) and operators who keep hardware and software running.",
    "notes": [
      "The DBA is an 'actor on the scene' who administers the database and its use.",
      null,
      "They use the database daily through canned transactions.",
      "They decide what data the database contains, so they care about its content."
    ]
  },
  {
    "id": "E5-Q3",
    "exam": 5,
    "no": 3,
    "chapter": "1",
    "lo": "L.O.1.1",
    "question": "Which pairing of a data-model category with an example is CORRECT?",
    "options": [
      "Physical (low-level) data model – the ER model.",
      "Representational (implementation) data model – the relational model.",
      "Self-describing data model – the network model.",
      "Conceptual (high-level) data model – the record format and access paths of a file."
    ],
    "answer": "B",
    "explanation": "Data model categories: conceptual (ER, EER, object), representational/record-based (relational, network, hierarchical), physical (storage details), and self-describing (XML, JSON, NoSQL key-value/document).",
    "notes": [
      "ER is a conceptual model, close to how users perceive data.",
      null,
      "Self-describing models (XML, JSON, key-value) store labels with the values; the network model is representational.",
      "Record formats and access paths are described by physical (low-level) models."
    ]
  },
  {
    "id": "E5-Q4",
    "exam": 5,
    "no": 4,
    "chapter": "1",
    "lo": "L.O.1.3",
    "question": "A DBA executes CREATE TABLE EMPLOYEE (…). Which DBMS component processes the statement and where is its result kept?",
    "options": [
      "The DDL compiler; it stores the description of the table (meta-data) in the system catalog.",
      "The DML compiler; it stores the rows of EMPLOYEE in the data files.",
      "The query optimizer; it stores an execution plan for the table.",
      "The runtime database processor; it writes the statement only to the transaction log."
    ],
    "answer": "A",
    "explanation": "DDL statements are processed by the DDL compiler, which records schema meta-data in the catalog. All other modules (query compiler, optimizer, runtime processor) then consult the catalog – this is what makes the database self-describing.",
    "notes": [
      null,
      "CREATE TABLE contains no rows; DML compilation is for queries and updates.",
      "The optimizer plans queries, it does not define schemas.",
      "Schema definitions must reach the catalog so the DBMS can use them."
    ]
  },
  {
    "id": "E5-Q5",
    "exam": 5,
    "no": 5,
    "chapter": "1",
    "lo": "L.O.1.3",
    "question": "Which pairing of a DBMS utility with its function is CORRECT?",
    "options": [
      "Performance monitoring – converts CSV files and loads them into tables.",
      "Incremental backup – copies the entire database every time it runs.",
      "Storage reorganization rebuilds indexes and reclaims space.",
      "Loading utility – collects statistics on CPU usage and lock waits."
    ],
    "answer": "C",
    "explanation": "DBMS utilities: loading (import existing files), backup (full or incremental), storage reorganization, and performance monitoring that helps the DBA decide on new indexes or memory parameters.",
    "notes": [
      "That is the loading utility.",
      "Incremental backup copies only the changes since the previous backup; copying everything is a full backup.",
      null,
      "That is performance monitoring."
    ]
  },
  {
    "id": "E5-Q6",
    "exam": 5,
    "no": 6,
    "chapter": "2",
    "lo": "L.O.1.2",
    "question": "In which phase of database design is the ER model used, and what comes next?",
    "options": [
      "In physical design, producing file structures and indexes; requirements analysis comes next.",
      "In logical design, producing SQL CREATE TABLE statements directly from the interviews.",
      "In conceptual design; logical design (data model mapping) follows.",
      "In requirements collection, where the ER diagram replaces interviews with users."
    ],
    "answer": "C",
    "explanation": "Design phases: (1) requirements collection and analysis, (2) conceptual design – ER/EER schema, DBMS-independent, (3) logical design – map to the relational model, (4) physical design – storage structures and indexes.",
    "notes": [
      "Physical design comes last and does not use ER diagrams.",
      "SQL tables are the result of mapping a conceptual schema.",
      null,
      "Requirements are gathered first; the ER schema is built from them."
    ]
  },
  {
    "id": "E5-Q7",
    "exam": 5,
    "no": 7,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "Refer to FIGURE 1. On the 1:1 relationship MANAGES, BRANCH has (1, 1) with a double line and STAFF has (0, 1). Which statement is CORRECT?",
    "image": "/images/csdl/E5F1.png",
    "imageCaption": "Figure 1 – Property Leasing ERD",
    "options": [
      "A branch may have no manager.",
      "Each branch has exactly one manager; a staff member manages at most one branch.",
      "Every staff member must manage exactly one branch.",
      "A staff member may manage many branches."
    ],
    "answer": "B",
    "explanation": "Read each (min, max) pair for the entity written beside it: BRANCH (1, 1) → each branch takes part in exactly one MANAGES instance; STAFF (0, 1) → at most one. Both maxima are 1, so the ratio is 1:1.",
    "notes": [
      "BRANCH has min = 1, i.e. total participation.",
      null,
      "STAFF has min = 0, i.e. partial participation.",
      "STAFF has max = 1."
    ]
  },
  {
    "id": "E5-Q8",
    "exam": 5,
    "no": 8,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "Refer to FIGURE 1. On OFFERS, PROPERTY has (1, 1). Suppose it is changed to (0, 1), the BRANCH side staying (0, N). What changes in the diagram?",
    "image": "/images/csdl/E5F1.png",
    "imageCaption": "Figure 1 – Property Leasing ERD",
    "options": [
      "PROPERTY's participation becomes partial; the ratio stays 1:N.",
      "Nothing changes, because min values are not shown in Chen notation.",
      "The ratio becomes M:N.",
      "The ratio becomes 1:1 because both minima are now 0."
    ],
    "answer": "A",
    "explanation": "Structural constraints have two independent parts: the max values give the cardinality ratio, the min values give participation (min = 0 partial, min ≥ 1 total).",
    "notes": [
      null,
      "Chen notation shows participation as single/double lines.",
      "PROPERTY's max is still 1.",
      "The ratio depends on the maxima (N and 1), not on the minima."
    ]
  },
  {
    "id": "E5-Q9",
    "exam": 5,
    "no": 9,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "When a UML class diagram is used instead of an ER diagram, which correspondence is CORRECT?",
    "options": [
      "Multiplicity * marks a primary-key attribute.",
      "An entity type corresponds to an association and a relationship type to a class.",
      "Entity type ↔ class, relationship type ↔ association, * = no upper bound.",
      "A UML class lists operations first, then the class name, then attributes."
    ],
    "answer": "C",
    "explanation": "UML notation: entity ↔ object, entity type ↔ class, relationship type ↔ association, relationship instance ↔ link; multiplicities such as 0..1, 1..*, * play the role of structural constraints.",
    "notes": [
      "* expresses an unbounded maximum, like N in (min, max).",
      "Entity type ↔ class, relationship type ↔ association.",
      null,
      "The order is name, attributes, operations."
    ]
  },
  {
    "id": "E5-Q10",
    "exam": 5,
    "no": 10,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "In Figure 1, the attribute PaymentNo of the entity PAYMENT is marked with a dashed underline. What is the formal database terminology for this attribute?",
    "image": "/images/csdl/E5F1.png",
    "imageCaption": "Figure 1 – Property Leasing ERD",
    "options": [
      "Partial Key (or Discriminator), which distinguishes among payment instances associated with the same owner PROPERTY instance.",
      "Foreign Key.",
      "Surrogate Primary Key.",
      "Derived Summary Key."
    ],
    "answer": "A",
    "explanation": "A dashed underline denotes a Partial Key (or Discriminator) of a weak entity type. It uniquely distinguishes weak entity instances that belong to the SAME owner entity occurrence.",
    "distractors": "{{1}} is a relational concept. {{2}} is an artificial key. {{3}} is a derived key."
  },
  {
    "id": "E5-Q11",
    "exam": 5,
    "no": 11,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "Every EMPLOYEE must work for a department (total participation in WORKS_FOR), and EMPLOYEE has its own key Ssn. Is EMPLOYEE a weak entity type?",
    "options": [
      "No, because weak entity types can never participate totally in a relationship.",
      "Yes, because it is drawn with a double line to the relationship.",
      "No: it is existence-dependent but has its own key.",
      "Yes, because total participation means existence dependency, and existence-dependent entities are weak."
    ],
    "answer": "C",
    "explanation": "A weak entity type has no key of its own and is identified through an owner. A strong entity type can still have total participation (existence dependency) in some relationship.",
    "notes": [
      "Weak entities always participate totally in their identifying relationship.",
      "A double line shows total participation, not weakness; weak entities use a double rectangle.",
      null,
      "Exam trap 2: weak ⇒ existence-dependent, but not conversely."
    ]
  },
  {
    "id": "E5-Q12",
    "exam": 5,
    "no": 12,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "In an initial ER design, DEPARTMENT has an attribute Manager whose values are the Ssn values of employees. What refinement should be made?",
    "options": [
      "Make Manager the key of DEPARTMENT.",
      "Make Manager a derived attribute.",
      "Make Manager a multivalued attribute.",
      "Model Manager as a relationship MANAGES with EMPLOYEE."
    ],
    "answer": "D",
    "explanation": "In iterative ER design, attributes that hold references to entities of another type are converted into relationship types; this makes participation and cardinality explicit.",
    "notes": [
      "Dnumber is the key; Manager is not even unique over time.",
      "It is stored information, not computed.",
      "A department has only one manager, and it would still hide a relationship.",
      null
    ]
  },
  {
    "id": "E5-Q13",
    "exam": 5,
    "no": 13,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "Refer to FIGURE 2. Why is it worthwhile to model PURCHASED as a subclass of PART instead of keeping every part only in PART?",
    "image": "/images/csdl/E5F2.png",
    "imageCaption": "Figure 2 – Manufacturing & Purchasing EERD",
    "options": [
      "Because every subclass must have its own primary key different from PartNo.",
      "Because a 'd' circle requires at least two subclasses that have no attributes of their own.",
      "Because PART is a weak entity type and needs subclasses to be identified.",
      "It has its own attribute and relationship that MFG_PART lacks."
    ],
    "answer": "D",
    "explanation": "Subclasses are worth creating when some entities have specific attributes or specific relationship types. If a subclass has almost nothing of its own, it is better merged into the superclass.",
    "notes": [
      "A subclass inherits the key of its superclass.",
      "Disjointness says nothing about local attributes.",
      "PART is a strong entity type with key PartNo.",
      null
    ]
  },
  {
    "id": "E5-Q14",
    "exam": 5,
    "no": 14,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "In Figure 2, PAYEE is modeled as a Category (Union Type) connected via a circle containing 'U' to superclasses VENDOR and CORP_SUPPLIER. What is the fundamental characteristic of Category inheritance?",
    "image": "/images/csdl/E5F2.png",
    "imageCaption": "Figure 2 – Manufacturing & Purchasing EERD",
    "options": [
      "A PAYEE entity inherits attributes and relationships selectively from only that specific superclass (either VENDOR or CORP_SUPPLIER) to which it belongs.",
      "A PAYEE entity inherits all attributes and relationships from both VENDOR and CORP_SUPPLIER simultaneously (multiple inheritance).",
      "A PAYEE entity must be both a VENDOR and a CORP_SUPPLIER at the same time.",
      "A PAYEE cannot have a primary key under any circumstances."
    ],
    "answer": "A",
    "explanation": "A Category (Union Type, marked with 'U') represents a subset of the union of distinct superclasses (VENDOR ∪ CORP_SUPPLIER). Members exhibit Selective Inheritance: an entity inherits attributes only from that specific superclass to which it actually belongs.",
    "distractors": "{{1}} describes multiple inheritance in a Shared Subclass. {{2}} describes an intersection (AND), whereas a Category is an OR. {{3}} is false because a Category possesses a surrogate or common key."
  },
  {
    "id": "E5-Q15",
    "exam": 5,
    "no": 15,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "Which EER diagram fragment is INVALID?",
    "options": [
      "A category C is defined over E1 and E2, which have different keys.",
      "E is specialized (disjoint, partial) into E1 and E2, and E1 and E2 are linked by a 1:1 relationship.",
      "Two entity types E1 and E3 are connected to an 'o' circle with subset marks, but no superclass is attached above the circle.",
      "E is specialized (overlapping, total) into E1 and E2, and only E2 takes part in a relationship R with E3."
    ],
    "answer": "C",
    "explanation": "A specialization/generalization circle must hang from a superclass; an 'orphan' circle with subclasses but no superclass is meaningless (textbook exercise 4.26c).",
    "notes": [
      "Valid: categories allow superclasses with different keys.",
      "Valid: an entity of E1 may be related to a different entity of E2.",
      null,
      "Valid: a subclass may have its own relationships."
    ]
  },
  {
    "id": "E5-Q16",
    "exam": 5,
    "no": 16,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "ENROLL(StuID, CourseID, Grade) has primary key {StuID, CourseID}. The tuple ('S01', NULL, 8.5) is inserted. What happens?",
    "options": [
      "It is accepted, because NULL is different from every other value, so the key is still unique.",
      "It is rejected only because of referential integrity.",
      "It is rejected: entity integrity forbids NULL in ANY attribute of the primary key, even if the other component is not NULL.",
      "It is accepted, because at least one component of the key is not NULL."
    ],
    "answer": "C",
    "explanation": "Entity integrity: for every tuple t, t[PK] has no NULL component. A NULL key component would make the tuple impossible to identify and to reference.",
    "notes": [
      "Uniqueness is not the issue; NULL itself is forbidden in a PK.",
      "The violation is entity integrity.",
      null,
      "Exam trap 9: no PK component may be NULL."
    ]
  },
  {
    "id": "E5-Q17",
    "exam": 5,
    "no": 17,
    "chapter": "3",
    "lo": "L.O.2.2",
    "question": "The ternary relationship ASSIGN(STUDENT, PROJECT, ADVISOR) has cardinality 1 on the ADVISOR side: each (student, project) pair has exactly one advisor. It is mapped to ASSIGN(StuID, ProjID, AdvID). What is the primary key?",
    "options": [
      "{StuID}",
      "{AdvID}",
      "{StuID, ProjID}",
      "{StuID, ProjID, AdvID}"
    ],
    "answer": "C",
    "explanation": "Step 7: the n-ary relation contains all n foreign keys; if participant E<sub>j</sub> has cardinality 1, its FK is left out of the primary key, which is formed by the remaining FKs.",
    "notes": [
      "A student can work on several projects.",
      "An advisor can supervise many (student, project) pairs.",
      null,
      "AdvID is functionally determined by the other two, so it must not be in the key (exam trap 8)."
    ]
  },
  {
    "id": "E5-Q18",
    "exam": 5,
    "no": 18,
    "chapter": "3",
    "lo": "L.O.2.2",
    "question": "In a 1:1 relationship, BOTH participating entity types have total participation. Which Step 3 option becomes possible and attractive?",
    "options": [
      "Merging both entity types into a single relation.",
      "Only a cross-reference relation can be used.",
      "Total–total 1:1 relationships cannot be mapped.",
      "Each relation must hold a NOT NULL foreign key to the other."
    ],
    "answer": "A",
    "explanation": "Step 3 offers: (1) the FK approach – FK on the total side; (2) merged relation – possible when both sides are total; (3) cross-reference relation – when both sides are partial.",
    "notes": [
      null,
      "That option mainly suits partial–partial cases with few links.",
      "They map most simply of all, by merging.",
      "Two mutually required FKs make inserting the first tuple impossible and duplicate the link."
    ]
  },
  {
    "id": "E5-Q19",
    "exam": 5,
    "no": 19,
    "chapter": "3",
    "lo": "L.O.2.2",
    "question": "ENGINEERING_MANAGER is a shared subclass of ENGINEER and MANAGER, both subclasses of EMPLOYEE (key Ssn). How is it mapped?",
    "options": [
      "Shared subclasses cannot be mapped to relations.",
      "As an ordinary subclass keyed by Ssn (PK and FK); no surrogate is needed.",
      "It needs two different keys, one from ENGINEER and one from MANAGER.",
      "A surrogate key must be introduced because it has two superclasses."
    ],
    "answer": "B",
    "explanation": "A shared subclass is an intersection: each entity is the same EMPLOYEE in both roles, so it is identified by the common key. Categories (unions) are the case needing Step 9.",
    "notes": [
      "They map with the Step 8 options.",
      null,
      "Both superclasses have the same key Ssn.",
      "Surrogates are for categories whose superclasses have different keys."
    ]
  },
  {
    "id": "E5-Q20",
    "exam": 5,
    "no": 20,
    "chapter": "3",
    "lo": "L.O.2.2",
    "question": "Each CATEGORY of an online shop may have at most one parent category, and a category may have many child categories. How is this recursive relationship mapped to the relational model?",
    "options": [
      "Two tables PARENT_CAT and CHILD_CAT, each holding a full copy of all categories.",
      "This cannot be mapped because a table may not reference itself.",
      "CATEGORY(CatID, Name, ParentID) with ParentID declared NOT NULL so that every category has a parent.",
      "CATEGORY(CatID, Name, ParentID), where ParentID is a nullable FK referencing CATEGORY(CatID)."
    ],
    "answer": "D",
    "explanation": "A recursive 1:N relationship follows the normal 1:N rule – put the FK on the N side – but the FK references the same table. It must allow NULL for entities without a parent. A separate relation would also work but is redundant for 1:N. [Question bank: Ch.2 Q.73]",
    "notes": [
      "Duplicating the entity is redundant and unnecessary.",
      "Self-referencing foreign keys are allowed.",
      "The root category has no parent, so ParentID must allow NULL.",
      null
    ],
    "qb": "2-73"
  },
  {
    "id": "E5-Q21",
    "exam": 5,
    "no": 21,
    "chapter": "3",
    "lo": "L.O.2.2",
    "question": "PUBLISHER (1) — PUBLISHES — (N) BOOK, where PubYear is an attribute of PUBLISHES and every book must have a publisher (double line on the BOOK side). Which mapping is CORRECT?",
    "options": [
      "PUBLISHER(PubID, Name); BOOK(ISBN, Title, PubID, PubYear) with PubID a NOT NULL foreign key.",
      "PUBLISHER(PubID, Name, PubYear); BOOK(ISBN, Title)",
      "PUBLISHER(PubID, Name); BOOK(ISBN, Title, PubID), and PubYear is dropped.",
      "PUBLISHER(PubID, Name); BOOK(ISBN, Title); PUBLISHES(ISBN, PubID, PubYear) is mandatory."
    ],
    "answer": "A",
    "explanation": "Three rules at once: (1) 1:N → FK on the N side; (2) an attribute of a 1:N relationship can move to the N-side relation (for M:N it must stay in the relationship relation); (3) total participation of BOOK → the FK is NOT NULL. [Question bank: Ch.2 Q.92]",
    "notes": [
      null,
      "A publisher publishes many books in different years; PubYear cannot be on the 1 side.",
      "Relationship attributes must be kept.",
      "For 1:N a separate relation is optional, not required."
    ],
    "qb": "2-92"
  },
  {
    "id": "E5-Q22",
    "exam": 5,
    "no": 22,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "Which of the following relational algebra expressions is mathematically equivalent to the Set Intersection operation R ∩ S, assuming R and S are union-compatible relations?",
    "options": [
      "R ∪ S - R",
      "R × S",
      "R - (R - S)",
      "σR=S(R ⋈ S)"
    ],
    "answer": "C",
    "explanation": "In set theory and relational algebra, set intersection can be derived using set difference: R ∩ S = R - (R - S). Subtracting from R all tuples that are not in S leaves exactly those tuples present in both R and S.",
    "distractors": "{{0}} is algebraically invalid. {{1}} is a Cartesian product. {{3}} is a join expression."
  },
  {
    "id": "E5-Q23",
    "exam": 5,
    "no": 23,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "R has 100 tuples and S has 50 tuples. What can be said about the number of tuples of R ⋈<sub>R.A = S.B</sub> S?",
    "options": [
      "Between 0 and 5,000 tuples.",
      "It is exactly 100.",
      "It is exactly 150.",
      "It is at least 50."
    ],
    "answer": "A",
    "explanation": "A join is σ<sub>condition</sub>(R × S): at most |R| × |S| = 5,000 tuples (when every pair matches) and at least 0. The join selectivity decides where the result lies.",
    "notes": [
      null,
      "That holds only in special cases, e.g. a foreign key R.A referencing the key S.B with no NULLs.",
      "A join never adds the cardinalities.",
      "If no values match the join returns 0 tuples."
    ]
  },
  {
    "id": "E5-Q24",
    "exam": 5,
    "no": 24,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "Which statement correctly distinguishes the DDL statement DROP TABLE PROPERTY; from the DML statement DELETE FROM PROPERTY;?",
    "options": [
      "DROP TABLE removes only the data rows and leaves the table definition intact; DELETE FROM purges the schema definition from the system catalog.",
      "DROP TABLE destroys both the table data and its schema definition in the system catalog; DELETE FROM deletes all rows within the table while preserving its schema definition for future inserts.",
      "DELETE FROM is irreversible, whereas DROP TABLE can always be rolled back using standard transaction logs.",
      "DROP TABLE is an asynchronous background process, whereas DELETE FROM is synchronous."
    ],
    "answer": "B",
    "explanation": "DROP TABLE is a DDL command that removes both the table data and its schema definition from the system catalog. DELETE FROM is a DML command that removes tuples but keeps the schema intact.",
    "distractors": "{{0}} inverts the definitions. {{2}} and {{3}} are incorrect."
  },
  {
    "id": "E5-Q25",
    "exam": 5,
    "no": 25,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "EMPLOYEE.Dno is declared `NOT NULL DEFAULT 1` with `FOREIGN KEY (Dno) REFERENCES DEPARTMENT(Dnumber) ON DELETE SET DEFAULT`. Department 4 is deleted. What happens to its employees?",
    "options": [
      "Their Dno becomes NULL.",
      "They are deleted together with the department.",
      "Their Dno becomes 1, the declared default.",
      "The deletion of department 4 is rejected."
    ],
    "answer": "C",
    "explanation": "SET DEFAULT keeps the child rows and moves their FK to the default value, e.g. moving staff of a closed department to a default department (department 1 must exist).",
    "notes": [
      "That would be SET NULL, which is also impossible here because of NOT NULL.",
      "That would be CASCADE.",
      null,
      "That would be RESTRICT / NO ACTION."
    ]
  },
  {
    "id": "E5-Q26",
    "exam": 5,
    "no": 26,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "What does RESTRICT mean in `ALTER TABLE COMPANY.EMPLOYEE DROP COLUMN Address RESTRICT;`?",
    "options": [
      "Access to the column is restricted to the DBA.",
      "Only the data of the column are deleted; the column itself is kept.",
      "The column is dropped together with every view and constraint that references it.",
      "The column is dropped only if nothing references it."
    ],
    "answer": "D",
    "explanation": "Schema evolution with ALTER TABLE: ADD COLUMN, DROP COLUMN … CASCADE | RESTRICT, ALTER COLUMN … SET DEFAULT, ADD/DROP CONSTRAINT.",
    "notes": [
      "RESTRICT is about dependent schema elements, not privileges.",
      "DROP COLUMN removes the column from the schema.",
      "That is CASCADE.",
      null
    ]
  },
  {
    "id": "E5-Q27",
    "exam": 5,
    "no": 27,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "Department 3 has three employees and ALL of them have Bonus = NULL. In the result of `SELECT Dno, COUNT(*), COUNT(Bonus), SUM(Bonus) FROM EMPLOYEE GROUP BY Dno;`, what is the row for Dno = 3?",
    "options": [
      "3, 3, 0, NULL",
      "3, 3, 0, 0",
      "3, 3, 3, 0",
      "3, 0, 0, 0"
    ],
    "answer": "A",
    "explanation": "Aggregates on a column ignore NULLs. If the input of an aggregate is empty or entirely NULL, COUNT returns 0 while SUM, AVG, MIN and MAX return NULL; COUNT(*) still counts the rows.",
    "notes": [
      null,
      "SUM of a column that is entirely NULL returns NULL.",
      "COUNT(Bonus) skips NULLs, and SUM over only NULLs is NULL, not 0.",
      "COUNT(*) counts rows regardless of NULLs."
    ]
  },
  {
    "id": "E5-Q28",
    "exam": 5,
    "no": 28,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "Which predicate is equivalent to `Dno IN (SELECT Dnumber FROM DEPARTMENT WHERE Mgr_ssn IS NOT NULL)`?",
    "options": [
      "Dno > ANY (SELECT Dnumber FROM DEPARTMENT WHERE Mgr_ssn IS NOT NULL)",
      "Dno = ALL (SELECT Dnumber FROM DEPARTMENT WHERE Mgr_ssn IS NOT NULL)",
      "Dno <> ANY (SELECT Dnumber FROM DEPARTMENT WHERE Mgr_ssn IS NOT NULL)",
      "Dno = ANY (SELECT Dnumber FROM DEPARTMENT WHERE Mgr_ssn IS NOT NULL)"
    ],
    "answer": "D",
    "explanation": "v IN (subquery) ≡ v = ANY (subquery) ≡ v = SOME (subquery). Correspondingly NOT IN ≡ <> ALL, which is why NOT IN fails when the set contains NULL.",
    "notes": [
      "This tests 'greater than at least one value'.",
      "= ALL requires equality with every value.",
      "<> ANY is true as soon as some value differs.",
      null
    ]
  },
  {
    "id": "E5-Q29",
    "exam": 5,
    "no": 29,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "How does CREATE ASSERTION differ from a CHECK constraint?",
    "options": [
      "CHECK constraints are evaluated whenever any table of the database changes.",
      "They are identical; ASSERTION is only an older keyword for CHECK.",
      "An assertion can only refer to one column of one table.",
      "An assertion is a general constraint that can span several tables."
    ],
    "answer": "D",
    "explanation": "Example: CREATE ASSERTION SALARY_CONSTRAINT CHECK (NOT EXISTS (SELECT * FROM EMPLOYEE E, EMPLOYEE M, DEPARTMENT D WHERE E.Salary > M.Salary AND E.Dno = D.Dnumber AND D.Mgr_ssn = M.Ssn)). Semantic rules that cannot be declared this way are enforced with triggers or in applications.",
    "notes": [
      "A CHECK is checked when the row of its own table is inserted or updated.",
      "Assertions are schema-level constraints with their own name.",
      "Assertions exist precisely for multi-table conditions.",
      null
    ]
  },
  {
    "id": "E5-Q30",
    "exam": 5,
    "no": 30,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "A row-level AFTER trigger on EMPLOYEE maintains the derived attribute DEPARTMENT.Total_sal. An UPDATE moves one employee from department 4 to department 5 and changes his salary. What must the UPDATING branch do?",
    "options": [
      "Subtract :OLD.Salary from Total_sal of department :OLD.Dno and add :NEW.Salary to Total_sal of department :NEW.Dno.",
      "Subtract :NEW.Salary from :OLD.Dno and add :OLD.Salary to :NEW.Dno.",
      "Do nothing, because Total_sal is recomputed automatically as a derived attribute.",
      "Add :NEW.Salary − :OLD.Salary to Total_sal of department :NEW.Dno only."
    ],
    "answer": "A",
    "explanation": "In the handbook's trigger: INSERTING adds :NEW.Salary to :NEW.Dno, DELETING subtracts :OLD.Salary from :OLD.Dno, UPDATING does both, using NVL to treat a NULL total as 0.",
    "notes": [
      null,
      "Old and new values are swapped.",
      "A stored derived attribute must be maintained explicitly.",
      "Department 4 would keep the old salary in its total."
    ]
  },
  {
    "id": "E5-Q31",
    "exam": 5,
    "no": 31,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "Consider `PROCEDURE sp_raise_salary(p_dno IN INT, p_factor IN NUMBER, p_updated_count OUT INT)`. Which statement is TRUE?",
    "options": [
      "Because it has an OUT parameter, the procedure can be called inside a SELECT list.",
      "p_updated_count starts with the value of the caller's variable and may be read before it is assigned.",
      "p_updated_count returns a value to the caller; the IN parameters only pass values in.",
      "The procedure can change p_dno and the caller will see the new value."
    ],
    "answer": "C",
    "explanation": "Parameter modes: IN (read-only input), OUT (result written by the procedure), IN OUT (both). Procedures return results through OUT/IN OUT parameters.",
    "notes": [
      "Procedures are called as statements; only functions can be used in SQL expressions.",
      "That describes an IN OUT parameter.",
      null,
      "IN parameters are read-only inside the procedure."
    ]
  },
  {
    "id": "E5-Q32",
    "exam": 5,
    "no": 32,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "An UPDATE statement modifies two rows of EMPLOYEE, which has a BEFORE statement-level trigger, a BEFORE row-level trigger, an AFTER row-level trigger and an AFTER statement-level trigger. In which order are they executed?",
    "options": [
      "AFTER statement, BEFORE row, AFTER row, BEFORE statement.",
      "BEFORE row (twice), BEFORE statement, the updates, AFTER statement, AFTER row (twice).",
      "All four triggers fire only once, after both rows have been updated.",
      "BEFORE statement; then, for each row, BEFORE row → the row is updated → AFTER row; finally AFTER statement."
    ],
    "answer": "D",
    "explanation": "Oracle firing order: BEFORE STATEMENT → for each affected row (BEFORE ROW → DML on the row → AFTER ROW) → AFTER STATEMENT. Row-level triggers therefore fire as many times as there are affected rows, statement-level ones once.",
    "notes": [
      "Statement-level triggers bracket the whole statement: BEFORE first, AFTER last.",
      "Statement-level BEFORE triggers fire before any row-level processing.",
      "BEFORE triggers run before the change, and row-level triggers run once per row.",
      null
    ]
  },
  {
    "id": "E5-Q33",
    "exam": 5,
    "no": 33,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "What does `SELECT COUNT(*), AVG(Salary) FROM EMPLOYEE;` (no GROUP BY) return?",
    "options": [
      "One row per employee.",
      "Exactly one row: the whole table is treated as a single group.",
      "One row per department.",
      "An error, because aggregates require GROUP BY."
    ],
    "answer": "B",
    "explanation": "Without GROUP BY all selected rows form one group and the aggregate query returns a single row (even when the table is empty).",
    "notes": [
      "Aggregates collapse the rows of a group into one row.",
      null,
      "There is no GROUP BY Dno.",
      "GROUP BY is optional; without it there is one group."
    ]
  },
  {
    "id": "E5-Q34",
    "exam": 5,
    "no": 34,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "Using the data below, what does this query return? `SELECT E.Fname, D.Dname FROM EMPLOYEE E LEFT JOIN DEPARTMENT D ON E.Dno = D.Dnumber WHERE D.Dnumber IS NULL;`",
    "code": "EMPLOYEE(EID, Fname, Dno)     DEPARTMENT(Dnumber, Dname)\n(1, Lan,  10)                 (10, HR)\n(2, Minh, 20)                 (30, IT)\n(3, Hoa,  NULL)               (40, Sales)\n(4, Tuan, 10)",
    "options": [
      "(Minh, NULL) and (Hoa, NULL).",
      "(NULL, IT) and (NULL, Sales).",
      "Only (Minh, NULL).",
      "Only (Hoa, NULL)."
    ],
    "answer": "A",
    "explanation": "LEFT JOIN keeps all employees and pads unmatched ones with NULLs. Adding WHERE D.Dnumber IS NULL keeps only the 'orphan' rows of the left table: Minh (20 does not exist) and Hoa (NULL Dno). Lan and Tuan match department 10. [Question bank: Ch.4 Q.60]",
    "notes": [
      null,
      "Those are the unmatched rows of the RIGHT table, which a LEFT join does not keep.",
      "Hoa's Dno is NULL, so her comparison is UNKNOWN and she is unmatched too.",
      "Minh's Dno = 20 has no matching department either."
    ],
    "qb": "4-60"
  },
  {
    "id": "E5-Q35",
    "exam": 5,
    "no": 35,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "How does a base table differ from a virtual table?",
    "options": [
      "A base table is a view and a virtual table is a stored table.",
      "A base table holds only numbers, a virtual table only strings.",
      "A base table is a schema and a virtual table is a catalog.",
      "A base table is stored by the DBMS; a virtual table (view) stores no data."
    ],
    "answer": "D",
    "explanation": "Relations declared with CREATE TABLE are base relations stored as files. Views (virtual relations) are derived from base tables when queried. [Question bank: Ch.4 Q.5]",
    "notes": [
      "The two terms are swapped.",
      "Data types are unrelated.",
      "Schemas and catalogs are namespaces.",
      null
    ],
    "qb": "4-5"
  },
  {
    "id": "E5-Q36",
    "exam": 5,
    "no": 36,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "Which statement renames a column in standard SQL?",
    "options": [
      "`RENAME COLUMN TableName.OldName TO NewName;`",
      "`ALTER TABLE TableName MODIFY COLUMN OldName NewName;`",
      "`ALTER TABLE TableName CHANGE OldName NewName DataType;`",
      "`ALTER TABLE TableName RENAME COLUMN OldName TO NewName;`"
    ],
    "answer": "D",
    "explanation": "Schema evolution with ALTER TABLE: ADD [COLUMN], DROP [COLUMN] … CASCADE|RESTRICT, ALTER COLUMN … SET/DROP DEFAULT, ADD/DROP CONSTRAINT, RENAME COLUMN … TO …. [Question bank: Ch.4 Q.28]",
    "notes": [
      "Column renaming is a clause of ALTER TABLE.",
      "MODIFY changes a column's type, not its name.",
      "A MySQL-specific form, not standard.",
      null
    ],
    "qb": "4-28"
  },
  {
    "id": "E5-Q37",
    "exam": 5,
    "no": 37,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "STUDENT has 40 rows and COURSE has 12 rows. What does `SELECT * FROM STUDENT, COURSE;` return?",
    "options": [
      "480 rows – the Cartesian product (CROSS JOIN).",
      "The natural join of the two tables.",
      "An error, because no join condition is given.",
      "52 rows, one for each row of the two tables."
    ],
    "answer": "A",
    "explanation": "Several tables in FROM without a join condition in WHERE produce every combination of rows (40 × 12 = 480). This is usually a mistake: the join condition was forgotten. [Question bank: Ch.4 Q.34; Ch.4 Q.36]",
    "notes": [
      null,
      "SQL does not join on common attributes unless NATURAL JOIN is written.",
      "The statement is legal.",
      "Rows are combined, not appended."
    ],
    "qb": "4-34,4-36"
  },
  {
    "id": "E5-Q38",
    "exam": 5,
    "no": 38,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "DEPARTMENT and DEPT_LOCATIONS both have an attribute named Dnumber. How do you refer to them in one query?",
    "options": [
      "The two tables cannot be used in the same query.",
      "Qualify each name, e.g. DEPARTMENT.Dnumber and DEPT_LOCATIONS.Dnumber.",
      "Rename one of the columns permanently with ALTER TABLE.",
      "SQL automatically uses the column of the first table listed in FROM."
    ],
    "answer": "B",
    "explanation": "When the same attribute name appears in several relations of the FROM clause, it must be qualified: relation.attribute (or alias.attribute). Otherwise the DBMS reports an ambiguous column. [Question bank: Ch.4 Q.37]",
    "notes": [
      "They can, as long as the names are qualified.",
      null,
      "Changing the schema is unnecessary.",
      "An unqualified ambiguous name is an error."
    ],
    "qb": "4-37"
  },
  {
    "id": "E5-Q39",
    "exam": 5,
    "no": 39,
    "chapter": "5",
    "lo": "L.O.2.3",
    "question": "Which statement about Armstrong's axioms (reflexivity, augmentation, transitivity) is TRUE?",
    "options": [
      "Union and decomposition must be added as axioms, otherwise the set is incomplete.",
      "They are sound (they derive only FDs that really hold) and complete (repeated use derives every FD in F<sup>+</sup>).",
      "They are complete but not sound.",
      "They can derive FDs that do not follow from F."
    ],
    "answer": "B",
    "explanation": "IR1 reflexivity, IR2 augmentation and IR3 transitivity form a sound and complete set. Decomposition, union and pseudotransitivity (IR4–IR6) can be proved from them.",
    "notes": [
      "Union and decomposition are derived rules; the three axioms are already complete.",
      null,
      "They are both sound and complete.",
      "That would make them unsound."
    ]
  },
  {
    "id": "E5-Q40",
    "exam": 5,
    "no": 40,
    "chapter": "5",
    "lo": "L.O.2.3",
    "question": "Are F = {A → BC, B → C} and G = {A → B, B → C} equivalent?",
    "options": [
      "Only F covers G; G does not cover F.",
      "Yes, they are equivalent.",
      "No, because G does not contain A → C.",
      "No, because F has two attributes on a right-hand side."
    ],
    "answer": "B",
    "explanation": "F ≡ G iff F covers G and G covers F, i.e. F<sup>+</sup> = G<sup>+</sup>. Check each FD X → Y of one set by computing X<sup>+</sup> under the other set.",
    "notes": [
      "G also covers F.",
      null,
      "A → C is derivable from G by transitivity.",
      "The form of the FDs does not matter, only their closures."
    ]
  },
  {
    "id": "E5-Q41",
    "exam": 5,
    "no": 41,
    "chapter": "5",
    "lo": "L.O.2.3",
    "question": "R(A, B, C, D, E) has F = {A → B, C → D, BD → E}. A and C never appear on the right-hand side of any FD. What can be concluded?",
    "options": [
      "R has two candidate keys: AC and BD.",
      "Every candidate key must contain E.",
      "A and C are non-prime attributes.",
      "AC is the only candidate key."
    ],
    "answer": "D",
    "explanation": "Attribute classification for finding keys: attributes only on the left (or nowhere) must be in every key; attributes only on the right never belong to a key; the others are tested by closure.",
    "notes": [
      "BD<sup>+</sup> = {B, D, E} does not contain A or C.",
      "E appears only on the right side, so it is never needed in a key.",
      "Attributes that are never determined must be in every key, so they are prime.",
      null
    ]
  },
  {
    "id": "E5-Q42",
    "exam": 5,
    "no": 42,
    "chapter": "5",
    "lo": "L.O.2.3",
    "question": "EMP_PROJ(Ssn, Ename, {PROJS(Pnumber, Hours)}) is a nested relation: each employee tuple contains a set of (Pnumber, Hours) pairs. How is it brought into 1NF?",
    "options": [
      "Split it into EMP_PROJ1(Ssn, Ename) and EMP_PROJ2(Ssn, Pnumber, Hours).",
      "Keep it, because a nested relation is already in 1NF.",
      "Add columns Pnumber1, Hours1, Pnumber2, Hours2, … to EMP_PROJ.",
      "Store the set as one string such as '1:32.5; 2:7.5'."
    ],
    "answer": "A",
    "explanation": "1NF requires atomic attribute values. A nested relation is normalised by moving the nested attributes into a new relation together with the key of the outer relation.",
    "notes": [
      null,
      "1NF forbids relation-valued (non-atomic) attributes.",
      "Repeating groups waste space with NULLs and limit the number of projects.",
      "The value is still not atomic for the DBMS."
    ]
  },
  {
    "id": "E5-Q43",
    "exam": 5,
    "no": 43,
    "chapter": "5",
    "lo": "L.O.2.3",
    "question": "ADDRESS(Street, City, Zip) has F = {{Street, City} → Zip, Zip → City}. It is in 3NF but not in BCNF. If it is decomposed into BCNF as R1(Zip, City) and R2(Zip, Street), what is lost?",
    "options": [
      "Nothing; a BCNF decomposition always preserves every FD.",
      "The lossless-join property is lost.",
      "The FD {Street, City} → Zip is no longer preserved.",
      "The dependency Zip → City is lost."
    ],
    "answer": "C",
    "explanation": "Some relations cannot be decomposed into BCNF while preserving all FDs. Designers often stop at 3NF to keep dependency preservation.",
    "notes": [
      "Exam trap 4: BCNF guarantees losslessness but not dependency preservation.",
      "R1 ∩ R2 = Zip is a key of R1, so the join is lossless.",
      null,
      "Zip → City is kept inside R1."
    ]
  },
  {
    "id": "E5-Q44",
    "exam": 5,
    "no": 44,
    "chapter": "5",
    "lo": "L.O.2.3",
    "question": "Most employees have no office phone, so an OfficePhone attribute in EMPLOYEE would be NULL in most tuples. What do the design guidelines recommend?",
    "options": [
      "Move OfficePhone into a separate relation to avoid frequent NULLs.",
      "Make OfficePhone part of the primary key of EMPLOYEE.",
      "Store 0 instead of NULL for employees without a phone.",
      "Keep OfficePhone in EMPLOYEE, because NULLs cost nothing and have a clear meaning."
    ],
    "answer": "A",
    "explanation": "Guideline 3 (reduce NULL values): avoid placing attributes whose values may frequently be NULL in a base relation; if NULLs are unavoidable they should apply only in exceptional cases.",
    "notes": [
      null,
      "PK attributes cannot be NULL, and it is not a key.",
      "A fake value is worse: it looks like real data.",
      "NULLs waste space and are ambiguous (not applicable vs unknown) in joins and aggregates."
    ]
  },
  {
    "id": "E5-Q45",
    "exam": 5,
    "no": 45,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "What is the main weakness of static hashing, and which overflow technique is the most common?",
    "options": [
      "It cannot have collisions, so no overflow technique is needed.",
      "Static hashing supports range queries very well; multiple hashing is the only overflow technique.",
      "Every insertion requires rehashing the whole file; open addressing is the most common technique.",
      "The fixed number of buckets; chaining overflow blocks."
    ],
    "answer": "D",
    "explanation": "Overflow techniques: open addressing (try next bucket), chaining (overflow blocks), multiple hashing (second hash function). Fixed M is why dynamic hashing (extendible, linear) was invented.",
    "notes": [
      "Many keys map to few buckets, so collisions are unavoidable.",
      "Hashing does not preserve order, so range queries are poor.",
      "No rehash happens on insertion, and chaining is the most common technique.",
      null
    ]
  },
  {
    "id": "E5-Q46",
    "exam": 5,
    "no": 46,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "The first level of a multilevel index has r<sub>1</sub> = 50,000 entries and the fan-out is fo = 100. How many levels t does the index have, and how many block accesses does a search need?",
    "options": [
      "t = 2 levels and 3 block accesses.",
      "10 block accesses, using binary search on the first level.",
      "t = 3 levels and 4 block accesses.",
      "t = 3 levels and 3 block accesses."
    ],
    "answer": "C",
    "explanation": "b<sub>1</sub> = ⌈50,000/100⌉ = 500, b<sub>2</sub> = ⌈500/100⌉ = 5, b<sub>3</sub> = ⌈5/100⌉ = 1 → t = 3. Search cost = t + 1 = 4 block accesses.",
    "notes": [
      "The second level still has 5 blocks, so a third (top) level is needed.",
      "That is the single-level cost ⌈log<sub>2</sub> 500⌉ + 1, not the multilevel cost.",
      null,
      "Forgets the extra access to the data block (+1)."
    ]
  },
  {
    "id": "E5-Q47",
    "exam": 5,
    "no": 47,
    "chapter": "7",
    "lo": "L.O.3.3",
    "question": "Which countermeasure is aimed specifically at preventing users from deducing information about individuals from aggregate queries such as SUM or AVG?",
    "options": [
      "Access control.",
      "Inference control.",
      "Data encryption.",
      "Flow control."
    ],
    "answer": "B",
    "explanation": "The four pillars of database security: access control (DAC, MAC, RBAC), inference control (statistical databases), flow control (covert channels) and encryption.",
    "notes": [
      "It decides who may access which objects; aggregate access may be legitimately granted.",
      null,
      "Encryption protects data stored or transmitted, not statistical answers.",
      "It prevents information from flowing to lower-level objects, e.g. through covert channels."
    ]
  },
  {
    "id": "E5-Q48",
    "exam": 5,
    "no": 48,
    "chapter": "7",
    "lo": "L.O.3.3",
    "question": "In the access matrix model of discretionary access control, what do the rows, columns and cells represent?",
    "options": [
      "Rows are security levels and columns are classifications.",
      "Rows = subjects, columns = objects, cells = privileges.",
      "Rows are objects, columns are privileges and cells are users.",
      "Rows are tables and cells hold the tuples of each table."
    ],
    "answer": "B",
    "explanation": "The access matrix is the conceptual model of DAC; GRANT and REVOKE add and remove entries in its cells.",
    "notes": [
      "That would be a MAC lattice, not an access matrix.",
      null,
      "Privileges are the contents of cells.",
      "The matrix describes authorizations, not data."
    ]
  },
  {
    "id": "E5-Q49",
    "exam": 5,
    "no": 49,
    "chapter": "7",
    "lo": "L.O.3.3",
    "question": "Which comparison of DAC and MAC is CORRECT?",
    "options": [
      "DAC is enforced through security labels, MAC through owners' GRANT statements.",
      "MAC is more flexible than DAC and therefore preferred by most commercial systems.",
      "Both models are equally vulnerable to Trojan horses.",
      "DAC is flexible but cannot control information flow; MAC is rigid and label-based."
    ],
    "answer": "D",
    "explanation": "DAC: privileges granted and revoked by owners, simple and widely used. MAC: subjects and objects get classifications (TS ≥ S ≥ C ≥ U) and the system enforces read/write rules.",
    "notes": [
      "The two are reversed.",
      "MAC is rigid; commercial systems mostly use DAC/RBAC.",
      "MAC's *-property is designed to block Trojan-horse leaks.",
      null
    ]
  },
  {
    "id": "E5-Q50",
    "exam": 5,
    "no": 50,
    "chapter": "7",
    "lo": "L.O.3.3",
    "question": "Why do secure systems usually combine public-key and symmetric encryption (hybrid encryption)?",
    "options": [
      "Because a PKI stores everyone's private keys centrally so that data can be recovered.",
      "Because encrypting twice always doubles the key length and hence the security.",
      "Encrypt data with a fast symmetric key and send only that key with public-key encryption.",
      "Because public-key encryption is faster than symmetric encryption for large tables."
    ],
    "answer": "C",
    "explanation": "Hybrid scheme: symmetric cipher (AES) for bulk data + asymmetric cipher (RSA) for the session key. PKI uses certificate authorities to issue digital certificates for public keys.",
    "notes": [
      "Private keys are kept by their owners; certificates bind identities to public keys.",
      "Security depends on the algorithm and key, not on encrypting twice.",
      null,
      "Public-key algorithms such as RSA are much slower."
    ]
  },
  {
    "id": "E6-Q1",
    "exam": 6,
    "no": 1,
    "chapter": "1",
    "lo": "L.O.1.1",
    "question": "Which statement about external views (multiple views of the data) is CORRECT?",
    "options": [
      "Each view keeps its own physical copy of the data it shows.",
      "Every user group must see the entire database, so views are only a display format.",
      "A view may show a subset or derived data and usually stores no data itself.",
      "Supporting several views makes data independence impossible."
    ],
    "answer": "C",
    "explanation": "One of the four characteristics of the database approach: support for multiple views. Different user groups see different subsets or derived data, which also helps security.",
    "notes": [
      "Exam trap 3 of Chapter 1: an external view usually stores no data of its own.",
      "The point of views is to show each group only the part it needs.",
      null,
      "Views are defined through the external/conceptual mapping, which is what provides logical data independence."
    ]
  },
  {
    "id": "E6-Q2",
    "exam": 6,
    "no": 2,
    "chapter": "1",
    "lo": "L.O.1.1",
    "question": "Which pairing of a DBMS user interface with its typical use is MOST appropriate?",
    "options": [
      "Forms-based interface – parametric users entering standard transactions, such as recording a new booking.",
      "Parametric interface with special keys (e.g. an ATM) – the DBA tuning buffer sizes.",
      "Menu-based interface – the DDL compiler translating CREATE TABLE statements.",
      "Natural-language interface – users who must already know SQL syntax."
    ],
    "answer": "A",
    "explanation": "DBMS interfaces: menu-based (browsing), forms-based (standard data entry, parametric users), GUIs (design tools, monitoring), natural-language, and parametric interfaces such as ATMs or POS scanners.",
    "notes": [
      null,
      "Such interfaces serve parametric end users performing a few fixed operations.",
      "Menus help casual users browse and build requests step by step.",
      "Natural-language interfaces translate ordinary sentences into queries for users who do not know SQL."
    ]
  },
  {
    "id": "E6-Q3",
    "exam": 6,
    "no": 3,
    "chapter": "1",
    "lo": "L.O.1.1",
    "question": "Which DBMS module executes compiled query plans and canned transactions at run time, working with the system catalog, concurrency control and backup/recovery?",
    "options": [
      "The precompiler.",
      "The stored data manager.",
      "The DDL compiler.",
      "The runtime database processor."
    ],
    "answer": "D",
    "explanation": "Flow inside a DBMS: DDL compiler → catalog; query compiler/optimizer → execution plan; precompiler + DML compiler → canned transactions; runtime database processor executes them, using concurrency control and recovery; stored data manager performs the disk I/O.",
    "notes": [
      "It extracts embedded DML statements from host-language programs.",
      "It moves blocks between disk and the buffer cache through the operating system.",
      "It processes schema definitions and writes meta-data to the catalog.",
      null
    ]
  },
  {
    "id": "E6-Q4",
    "exam": 6,
    "no": 4,
    "chapter": "1",
    "lo": "L.O.1.3",
    "question": "Compared with a three-tier architecture, which is a typical drawback of a two-tier (fat-client) client/server architecture?",
    "options": [
      "The application server becomes a single bottleneck between client and database.",
      "Logic lives on every client, and clients connect directly to the database server.",
      "It cannot use ODBC/JDBC to reach the database server.",
      "Clients are thin and only display web pages, so no logic can be reused."
    ],
    "answer": "B",
    "explanation": "Two-tier: client = presentation + business logic, talking straight to the DB server. Three-tier: presentation tier ↔ application server (business logic, security, connection pooling) ↔ database tier.",
    "notes": [
      "A two-tier design has no application server.",
      null,
      "Two-tier clients usually connect exactly through ODBC/JDBC.",
      "That describes the three-tier (thin-client) design."
    ]
  },
  {
    "id": "E6-Q5",
    "exam": 6,
    "no": 5,
    "chapter": "1",
    "lo": "L.O.1.3",
    "question": "Course numbers embed the department prefix ('CS1310') and are stored in COURSE, SECTION and PREREQUISITE. When department 'CS' is renamed 'CSSE', thousands of rows must change. Which redesign lets a future rename touch only ONE row?",
    "options": [
      "Write triggers that rewrite all course-number strings automatically.",
      "Copy the prefix into a separate column of each of the three tables.",
      "Add a DEPARTMENT table with a surrogate key and reference courses by numeric IDs.",
      "Add indexes on every Course_number column to speed up the mass update."
    ],
    "answer": "C",
    "explanation": "Storing each fact once (here: the prefix of a department) removes uncontrolled redundancy; meaningless surrogate keys keep references stable when descriptive values change (textbook exercise 1.14).",
    "notes": [
      "The prefix is still stored redundantly in many rows.",
      "That multiplies the copies of the prefix instead of storing it once.",
      null,
      "Faster updates do not remove the redundancy."
    ]
  },
  {
    "id": "E6-Q6",
    "exam": 6,
    "no": 6,
    "chapter": "2",
    "lo": "L.O.1.2",
    "question": "Mathematically, what is a relationship set R among entity types E1, E2, …, En?",
    "options": [
      "A superset of E1 × E2 × … × En that may also contain entities of other types.",
      "A subset of E1 × E2 × … × En.",
      "A set of attributes shared by E1, …, En.",
      "The union E1 ∪ E2 ∪ … ∪ En."
    ],
    "answer": "B",
    "explanation": "R ⊆ E1 × … × En; n is the degree. Each element (e1, …, en) is a relationship instance, and the structural constraints restrict how often each entity may appear.",
    "notes": [
      "R contains only combinations of entities from its participating types.",
      null,
      "Relationships associate entities; attributes describe them.",
      "A union is the idea behind a category, not a relationship."
    ]
  },
  {
    "id": "E6-Q7",
    "exam": 6,
    "no": 7,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "Refer to FIGURE 1. The key of FLIGHT_LEG is LegID, made up of LegNo and DepDate. Which statement is CORRECT?",
    "image": "/images/csdl/E6F1.png",
    "imageCaption": "Figure 1 – Airline Operations ERD",
    "options": [
      "To be minimal the key must also include Gate.",
      "LegID is a composite key; neither LegNo nor DepDate alone is unique.",
      "Composite attributes may not be used as keys in the ER model.",
      "LegNo and DepDate are two separate keys of FLIGHT_LEG."
    ],
    "answer": "B",
    "explanation": "Key constraint: values of the key attribute are distinct for every entity. When a composite attribute is the key, the combination of its components is unique and none of them can be dropped.",
    "notes": [
      "Adding Gate would make a superkey that is not minimal.",
      null,
      "A composite attribute can serve as a key if the combination is unique and minimal.",
      "Each of them repeats on its own (the same LegNo flies on many dates)."
    ]
  },
  {
    "id": "E6-Q8",
    "exam": 6,
    "no": 8,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "Refer to FIGURE 1. In ASSIGNS, FLIGHT_LEG has the constraint (0, 180). What does it express that the Chen ratio 1:N cannot?",
    "image": "/images/csdl/E6F1.png",
    "imageCaption": "Figure 1 – Airline Operations ERD",
    "options": [
      "A seat reservation may belong to up to 180 flight legs.",
      "Every flight leg always has exactly 180 reservations.",
      "Every flight leg must have at least 180 seat reservations.",
      "A flight leg has between 0 and 180 seat reservations."
    ],
    "answer": "D",
    "explanation": "The Chen ratio only says '1' or 'many'; a (min, max) pair can give exact bounds such as (0, 180), which is why many CASE tools prefer it.",
    "notes": [
      "The pair beside FLIGHT_LEG constrains FLIGHT_LEG's participation.",
      "That would be (180, 180).",
      "180 is the maximum, and the minimum is 0.",
      null
    ]
  },
  {
    "id": "E6-Q9",
    "exam": 6,
    "no": 9,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "Which statement about identifying relationships is TRUE?",
    "options": [
      "A weak entity type may have more than one identifying (owner) entity type, and its identifying relationship can then have a degree greater than two.",
      "The weak entity type may participate partially in its identifying relationship.",
      "A weak entity type always has exactly one owner, and the identifying relationship is always binary.",
      "The identifying relationship may be drawn as an ordinary single diamond."
    ],
    "answer": "A",
    "explanation": "Example: a weak entity identified by a combination of several owners (such as an interview identified by a candidate and a company). Its full key combines all owners' keys plus its partial key.",
    "notes": [
      null,
      "Its participation is always total.",
      "Several owners and a higher degree are possible.",
      "It is drawn as a double diamond."
    ]
  },
  {
    "id": "E6-Q10",
    "exam": 6,
    "no": 10,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "A CASE tool supports only binary relationships. How can the ternary relationship SUPPLY(SUPPLIER, PART, PROJECT) be represented without losing information?",
    "options": [
      "As a multivalued attribute {Project} of SUPPLIER.",
      "As three binary relationships CAN_SUPPLY, USES and SUPPLIES between the entity types.",
      "As a weak entity type SUPPLY with three identifying relationships, to SUPPLIER, PART and PROJECT as its owners.",
      "By dropping PROJECT and keeping SUPPLY between SUPPLIER and PART."
    ],
    "answer": "C",
    "explanation": "When only binary relationships are allowed, the n-ary relationship is turned into an entity type (usually weak) related to each participant by its own binary identifying relationship; each SUPPLY entity then stands for exactly one (supplier, part, project) triple.",
    "notes": [
      "It loses the link to the part and cannot express the triple.",
      "Three pairwise relationships are not equivalent to the ternary one.",
      null,
      "The project in each fact would be lost."
    ]
  },
  {
    "id": "E6-Q11",
    "exam": 6,
    "no": 11,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "Refer to FIGURE 1. BAGGAGE is identified through CHECKS by SEAT_RES, which is itself a weak entity type. Which statement is TRUE?",
    "image": "/images/csdl/E6F1.png",
    "imageCaption": "Figure 1 – Airline Operations ERD",
    "options": [
      "CHECKS must be an M:N relationship.",
      "The diagram is invalid, because the owner of a weak entity type must always be a strong entity type.",
      "A weak entity type may own another; BAGGAGE's key is (LegNo, DepDate, SeatNo, TagNo).",
      "BAGGAGE is identified by TagNo alone."
    ],
    "answer": "C",
    "explanation": "Identification can be nested: FLIGHT_LEG → SEAT_RES → BAGGAGE. Each weak level adds its partial key to the full key inherited from its owner.",
    "notes": [
      "An identifying relationship is 1:N (or 1:1) from owner to weak entity.",
      "Owners may themselves be weak, forming an identification chain.",
      null,
      "A partial key is only unique within one owner."
    ]
  },
  {
    "id": "E6-Q12",
    "exam": 6,
    "no": 12,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "A database designer connects BRANCH -(1:N)-> STAFF -(0:N)-> PROPERTY_FOR_RENT. When staff members leave the company, their properties temporarily lack assigned staff, severing the path connecting BRANCH to those properties. What design trap is this, and how is it resolved?",
    "options": [
      "A Chasm Trap; resolved by adding a direct relationship between BRANCH and PROPERTY_FOR_RENT.",
      "A Fan Trap; resolved by converting PROPERTY_FOR_RENT into a weak entity type.",
      "An Inheritance Conflict; resolved by introducing an EER Category with a surrogate key.",
      "A Lossy Join flaw; resolved by applying the Chase Algorithm on the relational schema."
    ],
    "answer": "A",
    "explanation": "A Chasm Trap occurs when a relationship pathway contains optional (partial) participation, resulting in lost connections for unassigned entities; it is resolved by adding a direct relationship.",
    "distractors": "Distractors: {{1}} describes a Fan Trap; {{2}} and {{3}} refer to EER category modeling and relational lossy joins."
  },
  {
    "id": "E6-Q13",
    "exam": 6,
    "no": 13,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "In EER notation, what do the letter 'U' inside a circle and the ⊂-shaped marks drawn on the lines to subclasses mean?",
    "options": [
      "'U' means universal, i.e. total participation of every superclass.",
      "Both symbols are decorative and carry no meaning.",
      "'U' marks a subset (specialization), and ⊂ marks show that the specialization is overlapping.",
      "'U' denotes a category (union); the ⊂ marks show the subset direction."
    ],
    "answer": "D",
    "explanation": "Circle with 'd' / 'o': disjoint / overlapping specialization. Circle with 'U': category. The subset symbol on a line points from the subclass towards the superset.",
    "notes": [
      "Totality is shown by a double line, not by the letter in the circle.",
      "They define the kind of construct and the direction of inclusion.",
      "Exam trap 9: 'U' is union; overlap is shown by 'o'.",
      null
    ]
  },
  {
    "id": "E6-Q14",
    "exam": 6,
    "no": 14,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "Refer to FIGURE 2. Is this EER schema a specialization hierarchy or a specialization lattice?",
    "image": "/images/csdl/E6F2.png",
    "imageCaption": "Figure 2 – Banking Assets EERD (specialization hierarchy)",
    "options": [
      "A hierarchy, because every subclass has exactly one superclass.",
      "Neither, because a subclass cannot itself be specialized.",
      "A lattice, because it uses both 'd' and 'o' circles.",
      "A lattice, because it has more than one level of specialization."
    ],
    "answer": "A",
    "explanation": "Hierarchy: each subclass participates as a subclass in exactly one class/subclass relationship (a tree). Lattice: at least one shared subclass with several superclasses, i.e. multiple inheritance (exam trap 10).",
    "notes": [
      null,
      "Subclasses can be specialized further (LIQUID_ASSET).",
      "The kind of constraint does not decide hierarchy vs lattice.",
      "Several levels alone still form a tree (hierarchy)."
    ]
  },
  {
    "id": "E6-Q15",
    "exam": 6,
    "no": 15,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "How is a disjoint, total specialization of VEHICLE into CAR and TRUCK drawn in a UML class diagram?",
    "options": [
      "Generalization arrows to VEHICLE labelled {disjoint, complete}.",
      "With arrows from VEHICLE to CAR and TRUCK ending in filled diamonds.",
      "With an association line labelled with the multiplicity 1..*.",
      "With generalization arrows annotated {overlapping, incomplete}."
    ],
    "answer": "A",
    "explanation": "EER → UML: entity type ↔ class; specialization/generalization ↔ generalization arrow with hollow triangle; defining attribute ↔ discriminator; disjoint/overlapping and total/partial ↔ {disjoint|overlapping, complete|incomplete}.",
    "notes": [
      null,
      "Filled diamonds denote composition, and the arrow points to the superclass.",
      "Associations model relationships, not inheritance.",
      "These keywords describe the opposite constraints."
    ]
  },
  {
    "id": "E6-Q16",
    "exam": 6,
    "no": 16,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "The rule 'no employee may earn more than his or her supervisor' belongs to which category of integrity constraints, and how is it usually enforced?",
    "options": [
      "An entity integrity constraint, enforced by the primary key.",
      "A semantic constraint, enforced with assertions or triggers.",
      "An inherent constraint of the relational model, enforced automatically.",
      "A referential integrity constraint, enforced by the FK Super_ssn."
    ],
    "answer": "B",
    "explanation": "Three groups of constraints: inherent (built into the model), explicit/schema-based (declared in DDL: domain, key, NOT NULL, entity and referential integrity) and semantic (business rules: assertions, triggers).",
    "notes": [
      "Entity integrity only forbids NULL in the primary key.",
      null,
      "Inherent constraints are properties such as 'no duplicate tuples'.",
      "The FK only guarantees that the supervisor exists, not the salary rule."
    ]
  },
  {
    "id": "E6-Q17",
    "exam": 6,
    "no": 17,
    "chapter": "3",
    "lo": "L.O.2.2",
    "question": "In the correspondence between ER and relational constructs, which pair is CORRECT?",
    "options": [
      "1:N relationship type ↔ always a new relation with two foreign keys.",
      "M:N relationship type ↔ a relation with two foreign keys.",
      "Value set ↔ primary key.",
      "Multivalued attribute ↔ an attribute of the entity's own relation."
    ],
    "answer": "B",
    "explanation": "Summary table: entity type ↔ entity relation; 1:1 or 1:N ↔ FK (or relationship relation); M:N ↔ relationship relation with 2 FKs; n-ary ↔ relationship relation with n FKs; simple attribute ↔ attribute; composite ↔ set of simple components; multivalued ↔ relation + FK; value set ↔ domain; key ↔ primary/secondary key.",
    "notes": [
      "A 1:N relationship becomes a foreign key in the N-side relation.",
      null,
      "A value set corresponds to the domain of an attribute.",
      "A multivalued attribute becomes a separate relation plus a foreign key."
    ]
  },
  {
    "id": "E6-Q18",
    "exam": 6,
    "no": 18,
    "chapter": "3",
    "lo": "L.O.2.2",
    "question": "Which statement about the Step 8 options for mapping a specialization is TRUE?",
    "options": [
      "8B is safe for a partial specialization, because each subclass keeps the inherited attributes.",
      "8D creates m + 1 relations, one per subclass plus one for the superclass.",
      "8C can represent an overlapping specialization with its single type attribute.",
      "8A needs joins but no NULLs; 8C/8D need no joins but contain many NULLs."
    ],
    "answer": "D",
    "explanation": "Choosing an option is a trade-off: number of relations and joins (8A) versus NULLs in a single wide relation (8C, 8D), subject to the constraints (8B needs total; 8C needs disjoint).",
    "notes": [
      "Superclass entities in no subclass would be lost.",
      "That is 8A; 8D creates a single relation with m Boolean flags.",
      "One type column cannot hold several subclass memberships; use 8D.",
      null
    ]
  },
  {
    "id": "E6-Q19",
    "exam": 6,
    "no": 19,
    "chapter": "3",
    "lo": "L.O.2.2",
    "question": "Refer to FIGURE 1. Applying the ER-to-relational mapping algorithm, how many relations are obtained?",
    "image": "/images/csdl/E6F1.png",
    "imageCaption": "Figure 1 – Airline Operations ERD",
    "options": [
      "5 relations: AIRPORT, AIRPORT_TERMINALS, FLIGHT_LEG, SEAT_RES and BAGGAGE.",
      "8 relations: one for each entity type and one for each relationship type.",
      "4 relations.",
      "6 relations, with a separate relation for DEPARTS."
    ],
    "answer": "A",
    "explanation": "AIRPORT(AirportCode); AIRPORT_TERMINALS(AirportCode, Terminal); FLIGHT_LEG(LegNo, DepDate, Gate, AirportCode); SEAT_RES(LegNo, DepDate, SeatNo, PassName); BAGGAGE(LegNo, DepDate, SeatNo, TagNo, Weight). Each weak relation's key contains the full key of its owner.",
    "notes": [
      null,
      "1:N and identifying relationships are mapped as foreign keys, not as relations.",
      "Forgets the separate relation for the multivalued attribute Terminals.",
      "DEPARTS is 1:N, so AirportCode becomes a foreign key in FLIGHT_LEG."
    ]
  },
  {
    "id": "E6-Q20",
    "exam": 6,
    "no": 20,
    "chapter": "3",
    "lo": "L.O.2.2",
    "question": "STAFF has key StaffID, composite attribute Name(First, Last), multivalued attribute {Skills}, attribute BirthDate and derived attribute Age (from BirthDate). Which mapping is CORRECT?",
    "options": [
      "STAFF(StaffID, First, Last, Skills, Age, BirthDate)",
      "STAFF(StaffID, Name, Skills, Age, BirthDate)",
      "STAFF(StaffID, First, Last, BirthDate) and STAFF_SKILL(StaffID, Skill); Age is not stored because it is derived.",
      "STAFF(StaffID, Name, BirthDate, Age) and STAFF_SKILL(StaffID, Skill)"
    ],
    "answer": "C",
    "explanation": "Composite → its simple components; multivalued → a separate relation keyed by (owner key, value); derived → usually not stored but computed when needed (storing it causes redundancy and becomes wrong over time). [Question bank: Ch.2 Q.93]",
    "notes": [
      "Skills must go to a separate relation; Age is derived.",
      "Composite and multivalued attributes cannot be stored as single columns.",
      null,
      "Name must be split into its components, and Age is redundant."
    ],
    "qb": "2-93"
  },
  {
    "id": "E6-Q21",
    "exam": 6,
    "no": 21,
    "chapter": "3",
    "lo": "L.O.2.2",
    "question": "STUDENT(StuID, Name) has a multivalued composite attribute Emails{EmailType, EmailAddress}. A student may have several e-mails, possibly of the same type, and the same address never repeats for one student. Which mapping is CORRECT?",
    "options": [
      "STUDENT(StuID, Name, Email1, Email2, Email3)",
      "STUDENT(StuID, Name) and STU_EMAIL(StuID, EmailAddress, EmailType) with key {StuID, EmailAddress}; StuID is a FK.",
      "STUDENT(StuID, Name, EmailType, EmailAddress)",
      "STUDENT(StuID, Name) and STU_EMAIL(StuID, EmailType, EmailAddress) with key {StuID, EmailType}."
    ],
    "answer": "B",
    "explanation": "A multivalued attribute becomes a separate relation; if it is composite, its components become columns. The key is the owner key plus the component that cannot repeat (EmailAddress), not the type. [Question bank: Ch.2 Q.82]",
    "notes": [
      "A fixed number of columns cannot hold an unknown number of e-mails.",
      null,
      "One student would need several rows, violating 1NF and the key StuID.",
      "That allows only ONE e-mail per type for each student."
    ],
    "qb": "2-82"
  },
  {
    "id": "E6-Q22",
    "exam": 6,
    "no": 22,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "Which expression returns the first and last names of employees who work in the department named 'Research'?",
    "options": [
      "π<sub>Fname, Lname</sub>(EMPLOYEE ⋈<sub>Dno = Dnumber</sub> σ<sub>Dname = 'Research'</sub>(DEPARTMENT))",
      "π<sub>Fname, Lname</sub>(EMPLOYEE × σ<sub>Dname = 'Research'</sub>(DEPARTMENT))",
      "π<sub>Fname, Lname</sub>(σ<sub>Dname = 'Research'</sub>(EMPLOYEE))",
      "π<sub>Fname, Lname</sub>(EMPLOYEE) ∪ π<sub>Dname</sub>(σ<sub>Dname = 'Research'</sub>(DEPARTMENT))"
    ],
    "answer": "A",
    "explanation": "Select the Research department, join it with EMPLOYEE on Dno = Dnumber, then project the names (textbook Query 1).",
    "notes": [
      null,
      "Without the join condition every employee is paired with the Research department.",
      "EMPLOYEE has no attribute Dname; DEPARTMENT must be joined.",
      "The operands are not union-compatible, and a union does not link employees to departments."
    ]
  },
  {
    "id": "E6-Q23",
    "exam": 6,
    "no": 23,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "R(A, B) = {(1, x), (2, y), (3, z)} and S(A, C) = {(2, p), (3, q), (4, r)}. How many tuples does the FULL outer join R ⟗<sub>R.A = S.A</sub> S return?",
    "options": [
      "3 tuples.",
      "2 tuples.",
      "4 tuples.",
      "9 tuples."
    ],
    "answer": "C",
    "explanation": "Matches: A = 2 and A = 3 (2 tuples). Unmatched R tuple (1, x) padded with NULL for C, and unmatched S tuple (4, r) padded with NULL for B: 2 + 1 + 1 = 4 tuples.",
    "notes": [
      "That is the left (or right) outer join.",
      "That is the inner join (A = 2 and A = 3).",
      null,
      "That is the Cartesian product."
    ]
  },
  {
    "id": "E6-Q24",
    "exam": 6,
    "no": 24,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "A view is created with: `CREATE VIEW HighPay AS SELECT * FROM EMP WHERE Salary > 50000 WITH CHECK OPTION;`. If a user attempts to execute `UPDATE HighPay SET Salary = 40000 WHERE EmpID = 101;`, what happens?",
    "options": [
      "The DBMS rejects the update with an error because the new tuple would violate the view's WHERE condition.",
      "The update succeeds, and the employee tuple remains visible in the view.",
      "The update succeeds, but the employee tuple vanishes from subsequent view queries.",
      "The DBMS automatically sets the employee's salary to 50001."
    ],
    "answer": "A",
    "explanation": "WITH CHECK OPTION ensures that all INSERT and UPDATE operations executed through the view satisfy the view's defining WHERE condition, rejecting modifications that violate it.",
    "distractors": "Distractors: {{1}}, {{2}} and {{3}} misstate the enforcement behavior of WITH CHECK OPTION."
  },
  {
    "id": "E6-Q25",
    "exam": 6,
    "no": 25,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "What is the effect of `DROP TABLE DEPARTMENT CASCADE;`?",
    "options": [
      "The command is rejected if any view references DEPARTMENT.",
      "The rows of every table referencing DEPARTMENT are deleted as well.",
      "The table and all constraints and views that reference it are removed.",
      "Only the rows of DEPARTMENT are deleted; the table definition stays."
    ],
    "answer": "C",
    "explanation": "DROP TABLE … CASCADE removes the table together with all schema elements that depend on it; with RESTRICT it is dropped only if nothing references it.",
    "notes": [
      "That is the behaviour of RESTRICT.",
      "CASCADE drops dependent schema elements, it does not delete data in other tables.",
      null,
      "That is DELETE FROM DEPARTMENT."
    ]
  },
  {
    "id": "E6-Q26",
    "exam": 6,
    "no": 26,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "Which clauses of an SQL SELECT statement are mandatory?",
    "options": [
      "All six clauses SELECT, FROM, WHERE, GROUP BY, HAVING and ORDER BY.",
      "SELECT, FROM and WHERE.",
      "SELECT, FROM, WHERE and ORDER BY.",
      "Only SELECT and FROM."
    ],
    "answer": "D",
    "explanation": "SELECT [DISTINCT|ALL] … FROM … [WHERE …] [GROUP BY …] [HAVING …] [ORDER BY … [ASC|DESC]]: the bracketed clauses are optional.",
    "notes": [
      "Only the first two are required.",
      "WHERE is optional; without it every row qualifies.",
      "ORDER BY is optional; without it the row order is unspecified.",
      null
    ]
  },
  {
    "id": "E6-Q27",
    "exam": 6,
    "no": 27,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "Which query returns the employees who work on ALL projects controlled by department 5?",
    "options": [
      "SELECT DISTINCT W.Essn FROM WORKS_ON W JOIN PROJECT P ON W.Pno = P.Pnumber WHERE P.Dnum = 5;",
      "SELECT E.Ssn FROM EMPLOYEE E JOIN WORKS_ON W ON E.Ssn = W.Essn GROUP BY E.Ssn HAVING COUNT(*) = (SELECT COUNT(*) FROM PROJECT WHERE Dnum = 5);",
      "SELECT E.Ssn FROM EMPLOYEE E JOIN WORKS_ON W ON E.Ssn = W.Essn JOIN PROJECT P ON W.Pno = P.Pnumber WHERE P.Dnum = 5 GROUP BY E.Ssn HAVING COUNT(DISTINCT W.Pno) = (SELECT COUNT(*) FROM PROJECT WHERE Dnum = 5);",
      "SELECT E.Ssn FROM EMPLOYEE E WHERE E.Dno = 5;"
    ],
    "answer": "C",
    "explanation": "Division by counting (method 3 in the handbook): keep only department-5 projects, group by employee and compare the number of DISTINCT projects with the total number of department-5 projects.",
    "notes": [
      "This returns employees working on at least one such project.",
      "It counts all of the employee's projects, not only those of department 5.",
      null,
      "This returns the employees of department 5, a different question."
    ]
  },
  {
    "id": "E6-Q28",
    "exam": 6,
    "no": 28,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "UPDATE EMPLOYEE SET Salary = Salary * 1.1 WHERE Dno = 5; modifies 8 rows. How many times does a statement-level AFTER UPDATE trigger fire, and how many times does a row-level (FOR EACH ROW) AFTER UPDATE trigger fire?",
    "options": [
      "Both fire once.",
      "Both fire 8 times.",
      "The statement-level trigger fires 8 times and the row-level trigger once.",
      "The statement-level trigger fires once; the row-level trigger fires 8 times."
    ],
    "answer": "D",
    "explanation": "FOR EACH ROW makes a trigger fire for every affected row and gives access to :OLD/:NEW; without it the trigger fires once per statement, however many rows are affected.",
    "notes": [
      "A row-level trigger fires once for each affected row.",
      "A statement-level trigger fires once per triggering statement.",
      "The two granularities are swapped.",
      null
    ]
  },
  {
    "id": "E6-Q29",
    "exam": 6,
    "no": 29,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "What distinguishes a stored FUNCTION from a stored PROCEDURE in Oracle PL/SQL?",
    "options": [
      "Functions cannot have parameters, procedures can.",
      "A function must RETURN a value and can be used in SQL; a procedure cannot.",
      "A procedure must have a RETURN clause, a function must not.",
      "Only procedures are stored on the database server; functions run on the client."
    ],
    "answer": "B",
    "explanation": "Example: CREATE FUNCTION f(p IN INT) RETURN NUMBER … can be used as SELECT f(Dno) FROM …; a procedure is called as a statement, e.g. sp_raise_salary(5, 10, v_cnt).",
    "notes": [
      "Both can take parameters.",
      null,
      "The roles are reversed.",
      "Both are stored server-side program units."
    ]
  },
  {
    "id": "E6-Q30",
    "exam": 6,
    "no": 30,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "Which statement about a cursor FOR loop such as `FOR rec IN cur_emp LOOP … END LOOP;` is TRUE?",
    "options": [
      "The programmer must still write OPEN, FETCH and CLOSE inside the loop.",
      "It opens, fetches row by row and closes the cursor automatically.",
      "It can only be used with cursors that return exactly one row.",
      "It loads all rows of the cursor into rec at once as an array."
    ],
    "answer": "B",
    "explanation": "Explicit cursors process a multi-row SELECT one row at a time. The cursor FOR loop is the compact form of OPEN – LOOP FETCH … EXIT WHEN %NOTFOUND – CLOSE.",
    "notes": [
      "The cursor FOR loop does these steps implicitly.",
      null,
      "It is meant for multi-row result sets.",
      "rec holds one row per iteration (row-at-a-time)."
    ]
  },
  {
    "id": "E6-Q31",
    "exam": 6,
    "no": 31,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "In `CURSOR cur_emp IS SELECT Ssn, Salary FROM EMPLOYEE WHERE Dno = p_dno FOR UPDATE OF Salary;` followed by `UPDATE EMPLOYEE SET Salary = Salary * 1.1 WHERE CURRENT OF cur_emp;`, what do FOR UPDATE and WHERE CURRENT OF do?",
    "options": [
      "WHERE CURRENT OF updates all rows still left in the cursor.",
      "WHERE CURRENT OF can be used with any cursor, even one declared without FOR UPDATE.",
      "FOR UPDATE makes the cursor update every row of EMPLOYEE automatically.",
      "FOR UPDATE locks the rows; WHERE CURRENT OF updates the last fetched row."
    ],
    "answer": "D",
    "explanation": "Positioned update (handbook exercise 3): declare the cursor FOR UPDATE OF the columns to change, then UPDATE … WHERE CURRENT OF cursor_name inside the fetch loop.",
    "notes": [
      "It targets only the current (last fetched) row.",
      "Positioned updates require a cursor declared FOR UPDATE.",
      "It only locks the selected rows; the UPDATE statement changes them.",
      null
    ]
  },
  {
    "id": "E6-Q32",
    "exam": 6,
    "no": 32,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "A foreign key is declared without any ON DELETE clause. What happens when a referenced parent row that still has child rows is deleted?",
    "options": [
      "The deletion is rejected: the default action is RESTRICT / NO ACTION.",
      "The child rows are deleted automatically.",
      "The parent is deleted and the child rows keep their old FK values.",
      "The child rows' foreign keys are set to NULL."
    ],
    "answer": "A",
    "explanation": "If no referential triggered action is specified, SQL uses RESTRICT/NO ACTION for both ON DELETE and ON UPDATE, which protects against accidental deletion of referenced data.",
    "notes": [
      null,
      "That would require ON DELETE CASCADE.",
      "That would violate referential integrity.",
      "That would require ON DELETE SET NULL."
    ]
  },
  {
    "id": "E6-Q33",
    "exam": 6,
    "no": 33,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "A trigger header is `AFTER INSERT OR UPDATE OF Salary, Dno OR DELETE ON EMPLOYEE FOR EACH ROW`. Which statement fires it?",
    "options": [
      "UPDATE DEPARTMENT SET Dname = 'HR' WHERE Dnumber = 4;",
      "UPDATE EMPLOYEE SET Dno = 4 WHERE Ssn = '123456789';",
      "SELECT * FROM EMPLOYEE WHERE Dno = 4;",
      "UPDATE EMPLOYEE SET Address = 'Ha Noi' WHERE Ssn = '123456789';"
    ],
    "answer": "B",
    "explanation": "UPDATE OF column-list restricts an update trigger to changes of the listed columns. This is how the handbook's Total_sal trigger avoids firing for unrelated updates.",
    "notes": [
      "The trigger is defined on EMPLOYEE, not DEPARTMENT.",
      null,
      "Queries never fire DML triggers.",
      "UPDATE OF Salary, Dno fires only when one of these columns is updated."
    ]
  },
  {
    "id": "E6-Q34",
    "exam": 6,
    "no": 34,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "`SELECT E.Fname, D.Dname FROM EMPLOYEE E, DEPARTMENT D WHERE E.Dno = D.Dnumber;` – does an employee with Dno = NULL appear in the result?",
    "options": [
      "Yes, joined with every department, because NULL matches any value.",
      "The query fails because Dno contains NULL.",
      "Yes, with Dname = NULL, because the comma means a LEFT OUTER JOIN.",
      "No: it is an inner join, so unmatched rows are dropped."
    ],
    "answer": "D",
    "explanation": "Listing tables in FROM and the join condition in WHERE is the classic inner join; unmatched rows, including those with NULL join values, are dropped. Outer joins must be written explicitly. [Question bank: Ch.4 Q.35]",
    "notes": [
      "NULL = value is UNKNOWN, never TRUE.",
      "NULLs do not cause an error.",
      "A comma join with a WHERE condition is an inner join.",
      null
    ],
    "qb": "4-35"
  },
  {
    "id": "E6-Q35",
    "exam": 6,
    "no": 35,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "Which statement about aliases (tuple variables) in SQL is TRUE?",
    "options": [
      "Aliases may be given only to columns, never to tables.",
      "A table can never be referenced twice in the same query, even with aliases.",
      "An alias renames the table permanently in the system catalog.",
      "They are needed when one relation appears twice, e.g. FROM EMPLOYEE E, EMPLOYEE S."
    ],
    "answer": "D",
    "explanation": "Example: FROM EMPLOYEE AS E, EMPLOYEE AS S WHERE E.Super_ssn = S.Ssn. Columns can also be renamed: SELECT Salary * 1.1 AS New_sal. [Question bank: Ch.4 Q.38]",
    "notes": [
      "Tables in FROM may have aliases.",
      "With two aliases it can (self-join).",
      "Aliases exist only within one query.",
      null
    ],
    "qb": "4-38"
  },
  {
    "id": "E6-Q36",
    "exam": 6,
    "no": 36,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "What does `SELECT * FROM EMPLOYEE ORDER BY Salary DESC, Lname;` do?",
    "options": [
      "By Salary descending, then by Lname ascending for equal salaries.",
      "Sorts by Lname first, then by Salary.",
      "Sorts both Salary and Lname in descending order.",
      "Returns the rows in an unspecified order because two sort keys conflict."
    ],
    "answer": "A",
    "explanation": "ORDER BY sorts by the first expression and uses the following ones to break ties. The default direction is ASC; DESC affects only the column it follows. [Question bank: Ch.4 Q.73]",
    "notes": [
      null,
      "The first column listed is the primary sort key.",
      "DESC applies only to the column immediately before it.",
      "Several sort keys are allowed; later keys break ties."
    ],
    "qb": "4-73"
  },
  {
    "id": "E6-Q37",
    "exam": 6,
    "no": 37,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "What does the query below return?",
    "code": "SELECT   D.Dname, COUNT(E.Ssn) AS NumF, MAX(E.Salary) AS TopSal\nFROM     DEPARTMENT D JOIN EMPLOYEE E ON D.Dnumber = E.Dno\nWHERE    E.Sex = 'F'\nGROUP BY D.Dname\nHAVING   COUNT(E.Ssn) >= 3\nORDER BY TopSal DESC;",
    "options": [
      "Every department, including those with fewer than three female employees.",
      "The female employees who earn the highest salary in the company.",
      "Per department with ≥ 3 female employees: name, number of women, top female salary, sorted by it descending.",
      "For each department with at least three employees, its name and the number of its female employees."
    ],
    "answer": "C",
    "explanation": "Logical order: FROM/JOIN → WHERE (keep female employees) → GROUP BY department → HAVING (≥ 3 women) → SELECT → ORDER BY TopSal DESC. [Question bank: Ch.4 Q.76]",
    "notes": [
      "HAVING removes such groups.",
      "Results are per department, not per employee.",
      null,
      "WHERE filters to female employees BEFORE grouping, so the count is of women only."
    ],
    "qb": "4-76"
  },
  {
    "id": "E6-Q38",
    "exam": 6,
    "no": 38,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "ORDERS.CustID references CUSTOMER.CustID and is nullable; ORDERS contains one walk-in order whose CustID is NULL. What happens when the statement below runs?",
    "code": "DELETE FROM CUSTOMER\nWHERE CustID NOT IN (SELECT CustID FROM ORDERS);",
    "options": [
      "No error, but no customers are deleted (the subquery contains NULL).",
      "It deletes every customer who has never placed an order.",
      "It deletes all customers.",
      "It fails with a foreign-key violation and nothing is deleted."
    ],
    "answer": "A",
    "explanation": "x NOT IN (…, NULL) is never TRUE (it is FALSE or UNKNOWN), so no row is deleted. Without the NULL the statement would safely delete only unreferenced customers. NOT EXISTS avoids this trap. [Question bank: Ch.4 Q.83]",
    "notes": [
      null,
      "That would happen only if the subquery contained no NULL.",
      "No row satisfies NOT IN here.",
      "No referenced customer is deleted, so no violation occurs."
    ],
    "qb": "4-83"
  },
  {
    "id": "E6-Q39",
    "exam": 6,
    "no": 39,
    "chapter": "5",
    "lo": "L.O.2.3",
    "question": "Given relation R(A, B, C, D) with functional dependencies F = {A → B, B → C, C → D, D → A}. How many distinct Candidate Keys does relation R possess?",
    "options": [
      "Exactly 1 candidate key: {A}.",
      "Exactly 2 candidate keys: {A} and {B}.",
      "Exactly 4 candidate keys: {A}, {B}, {C}, {D}.",
      "Exactly 1 composite candidate key: {A, B, C, D}."
    ],
    "answer": "C",
    "explanation": "Because of the circular dependency chain A -> B -> C -> D -> A, each single attribute closure equals the full relation R, yielding exactly 4 candidate keys: {A}, {B}, {C}, and {D}.",
    "distractors": "Distractors: {{0}} and {{1}} find only subsets of keys; {{3}} proposes a non-minimal superkey."
  },
  {
    "id": "E6-Q40",
    "exam": 6,
    "no": 40,
    "chapter": "5",
    "lo": "L.O.2.3",
    "question": "Which functional dependency is TRIVIAL?",
    "options": [
      "{Ssn, Pnumber} → Ssn",
      "Ssn → Ename",
      "{Ssn, Pnumber} → Hours",
      "Pnumber → {Pname, Plocation}"
    ],
    "answer": "A",
    "explanation": "X → Y is trivial when Y ⊆ X; it holds in every relation state (reflexivity). Normal forms only care about non-trivial dependencies.",
    "notes": [
      null,
      "Ename is not part of the left side.",
      "Hours is not part of the left side.",
      "The right side is not contained in the left side."
    ]
  },
  {
    "id": "E6-Q41",
    "exam": 6,
    "no": 41,
    "chapter": "5",
    "lo": "L.O.2.3",
    "question": "What is the limitation of the first key-finding algorithm (start with K = R and remove attributes one by one while K⁺ = R)?",
    "options": [
      "It requires F to be a minimal cover.",
      "It finds only ONE key, and which key it finds depends on the order of removal.",
      "It may return a set of attributes that is not even a superkey of R.",
      "It can be applied only when the relation R is already known to be in 3NF."
    ],
    "answer": "B",
    "explanation": "Removing attributes in a different order may lead to a different candidate key. To find all keys, use the second algorithm based on the sets of attributes appearing only on the left (L), only on the right (R) or on both sides (B). [Question bank: Ch.5 Q.67]",
    "notes": [
      "Any set of FDs can be used.",
      null,
      "K⁺ = R is checked at every step, so the result is always a superkey.",
      "It works for any relation."
    ],
    "qb": "5-67"
  },
  {
    "id": "E6-Q42",
    "exam": 6,
    "no": 42,
    "chapter": "5",
    "lo": "L.O.2.3",
    "question": "Relation `TEACH(Student, Course, Instructor)` has dependencies `F = {{Student, Course} -> Instructor, Instructor -> Course}`. Candidate keys are `{Student, Course}` and `{Student, Instructor}`. What is the exact highest normal form of `TEACH`?",
    "options": [
      "Second Normal Form (2NF) only.",
      "Boyce-Codd Normal Form (BCNF), because all attributes are prime attributes.",
      "Third Normal Form (3NF), because in `Instructor -> Course`, attribute `Course` is a prime attribute (part of a candidate key), but it violates BCNF because `Instructor` is not a superkey.",
      "First Normal Form (1NF), because `Course` depends transitively on `Student`."
    ],
    "answer": "C",
    "explanation": "In Instructor -> Course, Course is a prime attribute (part of candidate key {Student, Course}), which satisfies the 3NF relaxation; however, Instructor is not a superkey, violating BCNF.",
    "distractors": "Distractors: {{0}} underestimates the normal form; {{1}} and {{3}} misdiagnose the formal definitions of 1NF and BCNF."
  },
  {
    "id": "E6-Q43",
    "exam": 6,
    "no": 43,
    "chapter": "5",
    "lo": "L.O.2.3",
    "question": "R(StuID, CourseID, Grade, CourseName, Credits) has key {StuID, CourseID} and the FDs {StuID, CourseID} → Grade and CourseID → {CourseName, Credits}. Which decomposition brings R to 2NF?",
    "options": [
      "Keep R unchanged, because all its FDs have a left side in the key.",
      "R1(StuID, Grade) and R2(CourseID, CourseName, Credits).",
      "R1(StuID, CourseID) and R2(CourseName, Credits, Grade).",
      "R1(StuID, CourseID, Grade) and R2(CourseID, CourseName, Credits)."
    ],
    "answer": "D",
    "explanation": "2NF removes partial dependencies: move the attributes that depend on part of the key into a new relation with that part as its key; keep the rest with the full key.",
    "notes": [
      "CourseID → CourseName, Credits is a partial dependency on part of the key.",
      "Grade depends on the whole key, which R1 no longer contains.",
      "R2 has no key linking the attributes to courses or students.",
      null
    ]
  },
  {
    "id": "E6-Q44",
    "exam": 6,
    "no": 44,
    "chapter": "5",
    "lo": "L.O.2.3",
    "question": "R(A, B, C, D) has the minimal cover G = {A → B, B → C, A → D}. What schema does the 3NF synthesis algorithm produce?",
    "options": [
      "R1(A, B, C, D) only.",
      "R1(A, B), R2(B, C), R3(A, D).",
      "R1(A, B, D), R2(B, C) and R3(A).",
      "R1(A, B, D) and R2(B, C)."
    ],
    "answer": "D",
    "explanation": "Step 2: one relation per left side: A → {B, D} gives R1(A, B, D); B → C gives R2(B, C). Step 3: the key of R is A, which R1 contains, so nothing is added. Step 4: no relation is contained in another.",
    "notes": [
      "R is not in 3NF: C depends transitively on A through B.",
      "FDs with the same left side A are grouped into ONE relation.",
      "R1 already contains the key A, so no extra key relation is needed.",
      null
    ]
  },
  {
    "id": "E6-Q45",
    "exam": 6,
    "no": 45,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "Which statement about RAID 0 and RAID 1 is CORRECT?",
    "options": [
      "RAID 0 mirrors the data and RAID 1 stripes it.",
      "RAID 1 uses a parity disk to rebuild lost data.",
      "RAID 0 tolerates one disk failure thanks to striping.",
      "RAID 0 stripes without redundancy; RAID 1 mirrors."
    ],
    "answer": "D",
    "explanation": "RAID 0: block striping, capacity N × C, no fault tolerance (graphics, video rendering). RAID 1: mirroring, fast reads and the fastest recovery; often used for transaction logs.",
    "notes": [
      "The two levels are swapped.",
      "Parity is used by RAID 3, 4, 5 and 6; RAID 1 keeps full copies.",
      "Striping alone gives no fault tolerance.",
      null
    ]
  },
  {
    "id": "E6-Q46",
    "exam": 6,
    "no": 46,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "A B+-tree has internal order p = 10 and leaf order p<sub>leaf</sub> = 8. After deletions, what are the minimum occupancies of a non-root internal node and of a leaf, and what happens when a node falls below them?",
    "options": [
      "An internal node needs 2 pointers and a leaf 1 key.",
      "5 tree pointers and 4 keys; underflow causes redistribution or merging.",
      "An internal node needs 10 pointers and a leaf 8 keys, i.e. nodes are always full.",
      "The minimums are 5 and 4, and an underflowing node is split."
    ],
    "answer": "B",
    "explanation": "Occupancy rules: non-root internal nodes ≥ ⌈p/2⌉ tree pointers (⌈p/2⌉ − 1 keys), leaves ≥ ⌈p<sub>leaf</sub>/2⌉ keys, root ≥ 2 pointers. Deletion uses redistribution or merging, which may propagate upwards.",
    "notes": [
      "Only the root may have as few as 2 tree pointers.",
      null,
      "Nodes only need to be at least half full.",
      "Splitting handles overflow on insertion, not underflow."
    ]
  },
  {
    "id": "E6-Q47",
    "exam": 6,
    "no": 47,
    "chapter": "7",
    "lo": "L.O.3.3",
    "question": "Which list gives the DBA's privileged actions for managing accounts and security?",
    "options": [
      "Query optimisation, index creation, buffer tuning and backup.",
      "Writing triggers, stored procedures, cursors and views.",
      "Account creation, privilege granting, privilege revocation and security-level assignment.",
      "Encrypting, hashing, signing and certifying user passwords."
    ],
    "answer": "C",
    "explanation": "The DBA account (superuser) is responsible for the overall security: creating accounts, granting and revoking privileges (DAC) and assigning users to the proper security classification (MAC).",
    "notes": [
      "These are performance and recovery tasks, not security commands.",
      "These are programming tasks.",
      null,
      "These are cryptographic techniques, not the DBA's privileged commands."
    ]
  },
  {
    "id": "E6-Q48",
    "exam": 6,
    "no": 48,
    "chapter": "7",
    "lo": "L.O.3.3",
    "question": "Owner A1 grants SELECT on R to A2 WITH GRANT OPTION. A2 grants SELECT to A3 (WITH GRANT OPTION) and to A4. A3 grants SELECT to A5. A1 also grants SELECT directly to A5. Then A1 executes REVOKE SELECT ON R FROM A2 CASCADE. Who still has SELECT on R?",
    "options": [
      "Nobody except A1.",
      "Only A1 (the owner) and A5.",
      "A1 and A5, plus A3 because A3 had the grant option.",
      "A1, A3, A4 and A5."
    ],
    "answer": "B",
    "explanation": "CASCADE removes A2's privilege and every privilege derived only from it (A3, A4, and the A3 → A5 grant). A user keeps the privilege if another valid path from the owner exists, here A1 → A5.",
    "notes": [
      "A5 still has an independent grant received directly from A1.",
      null,
      "Having the grant option does not protect a privilege whose only source is revoked.",
      "A3 and A4 obtained their privilege only through A2, so they lose it."
    ]
  },
  {
    "id": "E6-Q49",
    "exam": 6,
    "no": 49,
    "chapter": "7",
    "lo": "L.O.3.3",
    "question": "A user must be able to read only the Name and Dno of employees in department 5. What is the standard discretionary approach?",
    "options": [
      "Grant SELECT on a view restricted to those rows and columns.",
      "GRANT SELECT ON EMPLOYEE WHERE Dno = 5 TO the user.",
      "GRANT SELECT (Name, Dno) ON EMPLOYEE TO the user.",
      "Encrypt the other columns of EMPLOYEE."
    ],
    "answer": "A",
    "explanation": "Views are a DAC mechanism: by granting privileges on a view instead of the base table, the owner hides both rows and columns that the user must not see.",
    "notes": [
      null,
      "GRANT has no WHERE clause; row restrictions are expressed through views.",
      "In standard SQL, SELECT cannot be granted on individual columns.",
      "Encryption is not an authorization mechanism."
    ]
  },
  {
    "id": "E6-Q50",
    "exam": 6,
    "no": 50,
    "chapter": "7",
    "lo": "L.O.3.3",
    "question": "Which statement about role-based access control (RBAC) is CORRECT?",
    "options": [
      "Once a role is granted to a user it can never be revoked.",
      "Roles are security labels such as Secret or Top Secret.",
      "Privileges are granted to roles and roles are granted to users.",
      "Privileges can only be granted to individual users, never to roles."
    ],
    "answer": "C",
    "explanation": "RBAC has three layers: users ↔ roles ↔ privileges. It scales much better than per-user DAC in large organisations and supports role hierarchies and separation of duties.",
    "notes": [
      "Roles can be revoked like any privilege.",
      "Labels belong to MAC.",
      null,
      "Granting to roles is the core idea of RBAC."
    ]
  },
  {
    "id": "E7-Q1",
    "exam": 7,
    "no": 1,
    "chapter": "1",
    "lo": "L.O.1.1",
    "question": "A company replaces the separate customer files kept by its Sales, Billing and Delivery programs with ONE shared customer file that all three programs read and write. Which problem does this Shared File Approach solve?",
    "options": [
      "Duplicate copies of customer data, and the inconsistencies between them, are eliminated.",
      "The record structure becomes flexible enough to suit the different needs of every program.",
      "Programs become independent of the physical organisation of the file.",
      "Several programs can safely update the file at the same moment."
    ],
    "answer": "A",
    "explanation": "File-based → shared file → database approach. Sharing one file removes duplicated copies (redundancy) and hence inconsistent versions; rigid structure, physical data dependency and lack of concurrency control remain until a DBMS is introduced. [Question bank: Ch.1 Q.5]",
    "notes": [
      null,
      "All programs must now agree on one structure, so the structure becomes more rigid, not more flexible.",
      "Each program still embeds the record layout; physical data dependency remains.",
      "A shared file has no concurrency control; that is only solved by a DBMS."
    ],
    "qb": "1-5"
  },
  {
    "id": "E7-Q2",
    "exam": 7,
    "no": 2,
    "chapter": "1",
    "lo": "L.O.1.1",
    "question": "While the month-end billing program is processing the CUSTOMER file, call-centre staff cannot open that file to look up a customer or run an ad-hoc query. Which limitation of the File-based Approach does this illustrate?",
    "options": [
      "Data redundancy.",
      "Rigid data structure.",
      "No support for concurrency control.",
      "Physical data dependency of the billing program."
    ],
    "answer": "C",
    "explanation": "In a file system a program typically locks the whole file while it works; other users must wait. A DBMS provides concurrency control so that many users can access the same data at the same time without interfering. [Question bank: Ch.1 Q.9]",
    "notes": [
      "Redundancy is duplicated storage of the same facts, not blocked access.",
      "That limitation concerns one structure being unable to satisfy different programs.",
      null,
      "That limitation concerns programs having to change when the file layout changes."
    ],
    "qb": "1-9"
  },
  {
    "id": "E7-Q3",
    "exam": 7,
    "no": 3,
    "chapter": "1",
    "lo": "L.O.1.1",
    "question": "Which sequence correctly orders the generations of database management systems in history?",
    "options": [
      "Network DBMSs → object-relational DBMSs → relational and hierarchical DBMSs.",
      "Object-oriented → relational → network.",
      "Relational DBMSs → hierarchical and network DBMSs → object-relational DBMSs.",
      "Hierarchical/network → relational → object-relational/object-oriented."
    ],
    "answer": "D",
    "explanation": "First generation: hierarchical (IMS) and network (CODASYL) systems; second: relational systems based on Codd's model; third: object-oriented and object-relational systems that add complex types and objects. [Question bank: Ch.1 Q.20]",
    "notes": [
      "Object-relational systems extend the relational model and therefore came after it.",
      "Object-oriented DBMSs are the most recent of these generations.",
      "Relational systems (1970s–80s) replaced the earlier hierarchical/network systems.",
      null
    ],
    "qb": "1-20"
  },
  {
    "id": "E7-Q4",
    "exam": 7,
    "no": 4,
    "chapter": "1",
    "lo": "L.O.1.1",
    "question": "What is a data model?",
    "options": [
      "The language used by end users and programs to retrieve and update data.",
      "A diagram showing how files are arranged on disk.",
      "Concepts for describing data, their relationships, and the constraints on them.",
      "A snapshot of all data stored in the database at one particular moment in time."
    ],
    "answer": "C",
    "explanation": "A data model provides the concepts (structure, operations, constraints) used to describe a database. Categories: object-based (e.g. ER), record-based/representational (relational, network, hierarchical) and physical. [Question bank: Ch.1 Q.36]",
    "notes": [
      "A query language is a DML, not a data model.",
      "That describes physical storage, not a data model.",
      null,
      "That is a database state (instance)."
    ],
    "qb": "1-36"
  },
  {
    "id": "E7-Q5",
    "exam": 7,
    "no": 5,
    "chapter": "1",
    "lo": "L.O.1.1",
    "question": "A retail chain runs a Distributed Database System at its three regional centres so that sales data are synchronised among warehouses. In the Data Management Systems Framework, which layer does this belong to?",
    "options": [
      "Layer 2 – Interoperability & Migration.",
      "Layer 1 – Database Technologies.",
      "Supporting Layer.",
      "Layer 3 – Information Extraction & Sharing."
    ],
    "answer": "B",
    "explanation": "Data Management Systems Framework: Layer 1 – database technologies (e.g. distributed DBs); Layer 2 – interoperability & migration (heterogeneous DBs, legacy migration, client/server); Layer 3 – information extraction & sharing (data warehousing, data mining …). [Question bank: Ch.1 Q.44]",
    "notes": [
      "Layer 2 covers making heterogeneous/legacy systems work together and client/server systems.",
      null,
      "Distributed DBMSs are core database technology, not a supporting service.",
      "Layer 3 covers data warehousing, data mining and similar analysis technologies."
    ],
    "qb": "1-44"
  },
  {
    "id": "E7-Q6",
    "exam": 7,
    "no": 6,
    "chapter": "1",
    "lo": "L.O.1.1",
    "question": "What is the main purpose of Data Warehousing?",
    "options": [
      "To replace the operational DBMS completely.",
      "To process the day-to-day transactions of the business in real time.",
      "To encrypt and compress data in order to reduce storage costs.",
      "To integrate data from many sources for analysis and decision support."
    ],
    "answer": "D",
    "explanation": "A data warehouse integrates historical data from many operational sources into a subject-oriented store used for reporting, OLAP and decision support. [Question bank: Ch.1 Q.56]",
    "notes": [
      "A warehouse is loaded from operational systems; it does not replace them.",
      "That is OLTP, handled by the operational database.",
      "Encryption and compression are storage/security techniques, not the goal of a warehouse.",
      null
    ],
    "qb": "1-56"
  },
  {
    "id": "E7-Q7",
    "exam": 7,
    "no": 7,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "The development of a database system consists of which two main activities?",
    "options": [
      "Conceptual design and physical design.",
      "Requirements collection and system testing.",
      "Normalisation and indexing.",
      "Database design and application design."
    ],
    "answer": "D",
    "explanation": "Database design produces the schemas (conceptual, logical, physical); application design focuses on the programs and interfaces that access the database and is usually treated as part of software engineering. [Question bank: Ch.2 Q.1]",
    "notes": [
      "These are two phases inside database design only.",
      "These are steps of a project, not the two main parallel activities.",
      "These are techniques used during design and tuning.",
      null
    ],
    "qb": "2-1"
  },
  {
    "id": "E7-Q8",
    "exam": 7,
    "no": 8,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "Which is NOT a reason for using the ER model during database design?",
    "options": [
      "The ER model automatically generates indexes and optimal query plans.",
      "User requirements are specified formally and without ambiguity.",
      "The conceptual schema is independent of any particular DBMS and of implementation details.",
      "Ordinary users can understand it, so it bridges requirements and logical design."
    ],
    "answer": "A",
    "explanation": "ER modelling is used in conceptual design because it is formal yet easy to understand and DBMS-independent. Indexes and query plans belong to physical design and the DBMS optimiser. [Question bank: Ch.2 Q.7]",
    "notes": [
      null,
      "This is a genuine benefit of a conceptual model.",
      "DBMS independence is a key benefit of ER.",
      "Readability for non-specialists is a stated benefit."
    ],
    "qb": "2-7"
  },
  {
    "id": "E7-Q9",
    "exam": 7,
    "no": 9,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "A designer writes (min, max) structural constraints on an ER diagram. Which pair is INVALID?",
    "options": [
      "(0, 1)",
      "(3, 2)",
      "(1, N)",
      "(2, 5)"
    ],
    "answer": "B",
    "explanation": "A (min, max) pair must satisfy 0 ≤ min ≤ max and max ≥ 1. min = 0 means partial participation, min ≥ 1 total participation. The notation can replace both the cardinality ratio and the single/double line. [Question bank: Ch.2 Q.26]",
    "notes": [
      "Valid: optional participation, at most once.",
      null,
      "Valid: mandatory participation, no upper bound.",
      "Valid: each entity participates between 2 and 5 times; min ≥ 1 also means total participation."
    ],
    "qb": "2-26"
  },
  {
    "id": "E7-Q10",
    "exam": 7,
    "no": 10,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "How does a user-defined subclass differ from a predicate-defined (condition-defined) subclass?",
    "options": [
      "User-defined subclasses can exist only in a category (union type).",
      "Membership is computed automatically by the system from the superclass's primary key value.",
      "No condition defines membership; users assign each entity to the subclass individually.",
      "A user-defined subclass always comes with a total constraint."
    ],
    "answer": "C",
    "explanation": "Three ways to determine subclass membership: predicate-defined (a condition on superclass attributes, written on the line), attribute-defined (all subclasses defined on the same attribute) and user-defined (no condition; membership is assigned individually). [Question bank: Ch.2 Q.45]",
    "notes": [
      "They are ordinary subclasses of a specialization.",
      "Keys do not decide subclass membership.",
      null,
      "Completeness is a separate constraint, independent of how membership is defined."
    ],
    "qb": "2-45"
  },
  {
    "id": "E7-Q11",
    "exam": 7,
    "no": 11,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "The relation STUDENT currently has 6 attributes and 1,200 tuples. Which statement is CORRECT?",
    "options": [
      "The tuples must always be stored and returned in insertion order.",
      "Its degree and cardinality are both 1,200.",
      "Its degree is 1,200 and its cardinality is 6.",
      "Degree 6 and cardinality 1,200."
    ],
    "answer": "D",
    "explanation": "Formal vs informal terms: relation = table, tuple = row, attribute = column, domain = data type; degree = number of attributes, cardinality = number of tuples (|r(R)|).",
    "notes": [
      "A relation is a set; its tuples have no inherent order.",
      "The degree counts attributes, not tuples.",
      "Degree = number of attributes (columns), cardinality = number of tuples (rows).",
      null
    ]
  },
  {
    "id": "E7-Q12",
    "exam": 7,
    "no": 12,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "Why is relational algebra called a CLOSED system?",
    "options": [
      "Every operation works on exactly two relations.",
      "Every operation returns a relation, so operations can be nested.",
      "Every relation must be in BCNF.",
      "No new operation can ever be added to it once the basic set is defined."
    ],
    "answer": "B",
    "explanation": "Closure: the result of each operation is itself a relation and can be the operand of another operation. This is what allows complex relational-algebra expressions and query trees. [Question bank: Ch.3 Q.1]",
    "notes": [
      "σ, π and ρ take a single relation.",
      null,
      "Normal forms are unrelated to closure.",
      "Additional operations (aggregates, outer joins) were added."
    ],
    "qb": "3-1"
  },
  {
    "id": "E7-Q13",
    "exam": 7,
    "no": 13,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "When a query needs several relational-algebra operations in sequence, how may it be written?",
    "options": [
      "Only with named intermediate relations, because nesting operations is not allowed.",
      "As one nested expression, or step by step with named intermediate relations.",
      "The two styles may give different results.",
      "Only as a single nested expression; intermediate results may not be named."
    ],
    "answer": "B",
    "explanation": "Example: π<sub>Fname,Lname</sub>(σ<sub>Dno=5</sub>(EMPLOYEE)) or DEP5 ← σ<sub>Dno=5</sub>(EMPLOYEE); RESULT ← π<sub>Fname,Lname</sub>(DEP5). Naming intermediate results also lets us rename attributes. [Question bank: Ch.3 Q.4]",
    "notes": [
      "Nesting is allowed because the algebra is closed.",
      null,
      "Both styles describe the same sequence of operations and give the same result.",
      "Intermediate results may be named, e.g. DEP5_EMPS ← σ<sub>Dno=5</sub>(EMPLOYEE)."
    ],
    "qb": "3-4"
  },
  {
    "id": "E7-Q14",
    "exam": 7,
    "no": 14,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "Given R(A, B) = {(1, p), (2, q), (4, r)} and S(A, B) = {(2, q), (4, s), (5, r)}, what is R ∪ S?",
    "options": [
      "{(1, p), (2, q), (2, q), (4, r), (4, s), (5, r)} – 6 tuples.",
      "{(2, q)} – 1 tuple.",
      "{(1, p), (2, q), (4, r), (4, s), (5, r)} – 5 tuples.",
      "{(1, p), (2, q), (4, r), (5, r)} – 4 tuples."
    ],
    "answer": "C",
    "explanation": "R ∪ S contains every tuple that is in R, in S, or in both; only tuples identical in ALL attributes are merged. Here only (2, q) is common. [Question bank: Ch.3 Q.18]",
    "notes": [
      "A relation is a set: the duplicate (2, q) appears only once.",
      "That is R ∩ S.",
      null,
      "(4, r) and (4, s) are different tuples; union compares whole tuples, not only A."
    ],
    "qb": "3-18"
  },
  {
    "id": "E7-Q15",
    "exam": 7,
    "no": 15,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "With R(A, B) = {(1, p), (2, q), (4, r)} and S(A, B) = {(2, q), (4, s), (5, r)}, what is S − R?",
    "options": [
      "{(5, r)}, because tuples with A = 4 occur in R.",
      "{(1, p), (4, r)}, the same as R − S, because difference is commutative.",
      "{(2, q)}, the tuples present in both relations.",
      "{(4, s), (5, r)}, which differs from R − S, so difference is not commutative."
    ],
    "answer": "D",
    "explanation": "S − R keeps the tuples of S that are not in R. Comparing R − S = {(1, p), (4, r)} with S − R = {(4, s), (5, r)} shows that DIFFERENCE is neither commutative nor associative, unlike ∪ and ∩. [Question bank: Ch.3 Q.21]",
    "notes": [
      "Difference compares whole tuples; (4, s) is not in R.",
      "{(1, p), (4, r)} is R − S; S − R is different.",
      "That is the intersection.",
      null
    ],
    "qb": "3-21"
  },
  {
    "id": "E7-Q16",
    "exam": 7,
    "no": 16,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "EMPLOYEE has 4 tuples whose Dno values are 5, 5, 4 and 1. What does ℑ<sub>COUNT Dno</sub>(EMPLOYEE) return, and how would you count the DISTINCT departments?",
    "options": [
      "1, because COUNT returns the number of departments that have more than one employee.",
      "4; and ℑ<sub>COUNT Dno</sub>(π<sub>Dno</sub>(EMPLOYEE)) also returns 4.",
      "4; to count distinct values, project first: ℑ<sub>COUNT Dno</sub>(π<sub>Dno</sub>(EMPLOYEE)) returns 3.",
      "3, because COUNT removes duplicate values automatically."
    ],
    "answer": "C",
    "explanation": "Exam point: COUNT does not eliminate duplicates. Because π in relational algebra returns a set, projecting before counting yields the number of distinct values. [Question bank: Ch.3 Q.40]",
    "notes": [
      "COUNT has no such condition.",
      "π eliminates duplicates in relational algebra, leaving {5, 4, 1}.",
      null,
      "COUNT simply counts tuples/values; it does not remove duplicates."
    ],
    "qb": "3-40"
  },
  {
    "id": "E7-Q17",
    "exam": 7,
    "no": 17,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "In relational calculus, which quantifiers are used, and when is a tuple variable BOUND?",
    "options": [
      "Only ∃ exists; every variable in a formula is free.",
      "∀ (universal) and ∃ (existential); a variable is bound if it is quantified, otherwise free.",
      "σ and π; a variable is bound when it is used in a selection condition of the formula.",
      "∪ and ∩; a variable is bound when it appears on the left-hand side of the formula."
    ],
    "answer": "B",
    "explanation": "In {t | COND(t)} the only free variable should be t (on the left of |). Variables introduced by (∃s) or (∀s) are bound. ∀ can be rewritten with ∃ and NOT: (∀x)(P) ≡ NOT (∃x)(NOT P). [Question bank: Ch.3 Q.48]",
    "notes": [
      "∀ also exists, and quantified variables are bound.",
      null,
      "σ and π are algebra operations.",
      "∪ and ∩ are set operations, not quantifiers."
    ],
    "qb": "3-48"
  },
  {
    "id": "E7-Q18",
    "exam": 7,
    "no": 18,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "STAFF(SID, Lvl) = {(S1, 2), (S2, 3), (S3, 5), (S4, NULL)} and GRADE(Lvl, Title) has the 4 tuples with Lvl = 1, 3, 4, 6. How many tuples does STAFF ⋈<sub>STAFF.Lvl &lt; GRADE.Lvl</sub> GRADE return?",
    "options": [
      "6",
      "10",
      "7",
      "16"
    ],
    "answer": "A",
    "explanation": "Theta join with <: S1 (2) < 3, 4, 6 → 3 tuples; S2 (3) < 4, 6 → 2; S3 (5) < 6 → 1; S4 (NULL) → 0. Total 3 + 2 + 1 = 6. A theta join need not use '='. [Question bank: Ch.3 Q.61]",
    "notes": [
      null,
      "S4 has NULL, so every comparison is UNKNOWN and S4 matches nothing.",
      "That would be the count for ≤ (S2 = 3 also matches GRADE 3).",
      "That is the Cartesian product 4 × 4, ignoring the condition."
    ],
    "qb": "3-61"
  },
  {
    "id": "E7-Q19",
    "exam": 7,
    "no": 19,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "R(StuID, Name) and S(EmpCode, FullName) have the same degree and the matching attributes come from the same domains. Is R ∪ S valid?",
    "options": [
      "Yes: same degree and matching domains are enough; names may differ.",
      "No, because a union is only allowed between relations having the same primary key.",
      "No, because the attribute names must be exactly the same.",
      "Yes, but only if R and S also have the same number of tuples."
    ],
    "answer": "A",
    "explanation": "∪, ∩ and − require union-compatible operands: same number of attributes and dom(Ai) = dom(Bi) for each i. By convention the result takes the attribute names of the first operand.",
    "notes": [
      null,
      "Keys play no role in union compatibility.",
      "Identical names are not required (exam trap 3).",
      "Cardinalities may differ."
    ]
  },
  {
    "id": "E7-Q20",
    "exam": 7,
    "no": 20,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "What does the aggregate expression ℑ<sub>COUNT Ssn, AVERAGE Salary</sub>(EMPLOYEE) return?",
    "options": [
      "An error, because aggregates need grouping attributes on the left of ℑ.",
      "Two scalar numbers that are not relations.",
      "A relation containing one tuple with two attributes.",
      "One tuple for every employee, each containing the overall count and average."
    ],
    "answer": "C",
    "explanation": "<grouping attributes> ℑ <function list> (R). Without grouping attributes the aggregates are applied to the whole relation and the result is a single-tuple relation. With grouping attributes, one tuple is produced per group.",
    "notes": [
      "Grouping attributes are optional.",
      "The algebra is closed: every operation returns a relation (exam trap 7).",
      null,
      "Without grouping attributes the whole relation is one group, giving one tuple."
    ]
  },
  {
    "id": "E7-Q21",
    "exam": 7,
    "no": 21,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "The expression π<sub>Ssn, Salary − Deduction, 2000 × Years_service</sub>(EMPLOYEE) is an example of which operation?",
    "options": [
      "A theta join.",
      "An aggregate function ℑ.",
      "Generalized projection.",
      "The RENAME operation ρ."
    ],
    "answer": "C",
    "explanation": "Generalized projection π<sub>F1, …, Fn</sub>(R) computes each Fi from the attributes of a tuple (arithmetic, constants). It is typically combined with ρ to name the computed columns, e.g. Net_salary.",
    "notes": [
      "Only one relation is involved.",
      "ℑ applies SUM, COUNT, AVG… over groups of tuples, not row-by-row arithmetic.",
      null,
      "ρ only renames a relation or its attributes."
    ]
  },
  {
    "id": "E7-Q22",
    "exam": 7,
    "no": 22,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "Which statement about relational algebra and SQL is TRUE?",
    "options": [
      "Relational algebra is procedural; SQL is declarative.",
      "Both are procedural, because both are executed by a computer.",
      "SQL is procedural and relational algebra is declarative.",
      "Relational algebra cannot express any query that SQL can express."
    ],
    "answer": "A",
    "explanation": "An algebra expression is a sequence of operations (a query tree). SQL and relational calculus describe the result by conditions; the optimiser chooses the operations and their order.",
    "notes": [
      null,
      "Being executed does not make a language procedural.",
      "Exam trap 10: it is the other way round.",
      "The basic algebra is relationally complete; SQL adds aggregates, ordering, etc."
    ]
  },
  {
    "id": "E7-Q23",
    "exam": 7,
    "no": 23,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "Which version of the SQL standard added triggers, recursive queries and object-oriented features?",
    "options": [
      "SQL:2006.",
      "SQL:1999 (SQL3).",
      "SQL-86.",
      "SQL-92 (SQL2)."
    ],
    "answer": "B",
    "explanation": "SQL history: SQL-86 → SQL-92 (SQL2) → SQL:1999 (SQL3: triggers, recursive queries, object-relational features) → SQL:2003 (XML, window functions, generated columns) → SQL:2006 (SQL with XML/XQuery). [Question bank: Ch.4 Q.2]",
    "notes": [
      "SQL:2006 defined how SQL works with XML/XQuery.",
      null,
      "SQL-86 was the first standard.",
      "SQL-92 was a major revision but did not standardise triggers or recursion."
    ],
    "qb": "4-2"
  },
  {
    "id": "E7-Q24",
    "exam": 7,
    "no": 24,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "Which group of events can NOT fire a trigger in Oracle?",
    "options": [
      "Database events: SERVERERROR, LOGON, LOGOFF, STARTUP, SHUTDOWN.",
      "DDL statements: CREATE, ALTER, DROP.",
      "DML statements: INSERT, UPDATE, DELETE.",
      "Hardware events such as a full disk, a power failure or CPU overload."
    ],
    "answer": "D",
    "explanation": "Oracle triggers can be defined on DML statements, DDL statements and database events. Hardware conditions are not database events. [Question bank: Ch.4 Q.94]",
    "notes": [
      "Oracle supports system/database event triggers.",
      "Oracle supports DDL triggers.",
      "These are the classic triggering events.",
      null
    ],
    "qb": "4-94"
  },
  {
    "id": "E7-Q25",
    "exam": 7,
    "no": 25,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "What does the trigger below do?",
    "code": "CREATE OR REPLACE TRIGGER trg_ins_emp_v\nINSTEAD OF INSERT ON EMP_V\nFOR EACH ROW\nBEGIN\n  INSERT INTO EMPLOYEE(Ssn, Fname, Salary)\n  VALUES (:NEW.Ssn, :NEW.Fname, :NEW.Salary);\nEND;",
    "options": [
      "It runs after every INSERT into EMPLOYEE.",
      "It turns an INSERT on view EMP_V into an INSERT into table EMPLOYEE.",
      "Nothing: triggers can only be defined on tables, never on views.",
      "It runs before an INSERT on the base table EMPLOYEE."
    ],
    "answer": "B",
    "explanation": "INSTEAD OF triggers make non-updatable views (joins, aggregates, …) updatable: the DBMS executes the trigger body instead of the DML on the view. [Question bank: Ch.4 Q.102]",
    "notes": [
      "INSTEAD OF triggers do not run before/after the statement; they replace it.",
      null,
      "INSTEAD OF triggers exist precisely for views.",
      "The trigger is defined ON the view, not on the table."
    ],
    "qb": "4-102"
  },
  {
    "id": "E7-Q26",
    "exam": 7,
    "no": 26,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "How does an explicit cursor differ from an implicit cursor in PL/SQL?",
    "options": [
      "Explicit: programmer-declared for multi-row queries; implicit: created by PL/SQL for SELECT INTO/DML.",
      "An implicit cursor must be opened, fetched and closed by the programmer explicitly.",
      "An explicit cursor is always faster, because PL/SQL caches its rows in memory.",
      "Explicit cursors can only be used inside triggers, never in procedures."
    ],
    "answer": "A",
    "explanation": "Implicit cursors are managed by PL/SQL for single-row SELECT INTO and DML statements (SQL%ROWCOUNT, SQL%FOUND). Explicit cursors are declared, opened, fetched and closed by the programmer to process a multi-row result one row at a time. [Question bank: Ch.4 Q.117]",
    "notes": [
      null,
      "PL/SQL opens and closes implicit cursors automatically.",
      "Speed is not what distinguishes them.",
      "They are used in any PL/SQL block, procedure or function."
    ],
    "qb": "4-117"
  },
  {
    "id": "E7-Q27",
    "exam": 7,
    "no": 27,
    "chapter": "5",
    "lo": "L.O.2.3",
    "question": "How is NORMALISATION defined?",
    "options": [
      "Decomposing unsatisfactory relations into smaller relations.",
      "The process of mapping an ER schema to relations.",
      "The process of building indexes on key attributes.",
      "The process of merging small relations into one large relation to reduce joins."
    ],
    "answer": "A",
    "explanation": "Normalisation analyses relation schemas using their FDs and keys and decomposes them into smaller relations that satisfy higher normal forms, reducing redundancy and update anomalies. [Question bank: Ch.5 Q.8]",
    "notes": [
      null,
      "That is logical design (data model mapping).",
      "Indexing is physical design.",
      "That is the opposite (denormalisation)."
    ],
    "qb": "5-8"
  },
  {
    "id": "E7-Q28",
    "exam": 7,
    "no": 28,
    "chapter": "5",
    "lo": "L.O.2.3",
    "question": "STUDENT(StuID, CitizenID, Name) has StuID → CitizenID, CitizenID → Name, and CitizenID is a candidate key (CitizenID → StuID). Which statement is TRUE?",
    "options": [
      "It violates 1NF because CitizenID and StuID identify the same student.",
      "The chain passes through a candidate key, so it violates neither 3NF nor BCNF.",
      "It violates 2NF because it has two candidate keys.",
      "It has a transitive dependency, so STUDENT violates 3NF."
    ],
    "answer": "B",
    "explanation": "X → Y → Z is a problematic transitive dependency only when Y is not a (super)key. Here every determinant (StuID, CitizenID) is a candidate key, so STUDENT is in BCNF. [Question bank: Ch.5 Q.44]",
    "notes": [
      "All attributes are atomic.",
      null,
      "Several candidate keys never cause a 2NF violation by themselves.",
      "A transitive dependency is only harmful when the middle attribute is not a candidate key."
    ],
    "qb": "5-44"
  },
  {
    "id": "E7-Q29",
    "exam": 7,
    "no": 29,
    "chapter": "5",
    "lo": "L.O.2.3",
    "question": "When the chase (matrix) test is applied to a decomposition of R into n relations, when may we conclude that the decomposition has the lossless-join property?",
    "options": [
      "Only when every row of the matrix becomes all a-symbols.",
      "When the matrix is unchanged after the first pass.",
      "When at least one column becomes all a-symbols.",
      "When at least one row becomes entirely a-symbols."
    ],
    "answer": "D",
    "explanation": "Algorithm 15.3: build one row per Ri and one column per attribute, put a<sub>j</sub> where Ri contains Aj and b<sub>ij</sub> elsewhere, then repeatedly equate symbols using the FDs. If some row becomes a<sub>1</sub>…a<sub>n</sub>, the join reproduces R without spurious tuples.",
    "notes": [
      "One full a-row is enough (exam trap 8).",
      "An unchanged matrix without an all-a row means the decomposition is lossy.",
      "The test looks at rows, one per decomposed relation.",
      null
    ]
  },
  {
    "id": "E7-Q30",
    "exam": 7,
    "no": 30,
    "chapter": "5",
    "lo": "L.O.2.3",
    "question": "Which of the following is NOT one of the informal design guidelines (goodness measures) for relation schemas?",
    "options": [
      "Design relations so that joins on matching primary/foreign keys do not generate spurious tuples.",
      "Avoid redundant information, which causes insertion, deletion and modification anomalies.",
      "Merge as many entity types as possible into one relation, so that joins are never needed.",
      "Give each relation a clear meaning: one entity type or one relationship type per relation."
    ],
    "answer": "C",
    "explanation": "The four goodness measures: clear semantics, little redundancy (no anomalies), few NULL values, no spurious tuples. Merging unrelated entity types violates the first two.",
    "notes": [
      "This is guideline 4.",
      "This is guideline 2.",
      null,
      "This is guideline 1 (semantics of attributes)."
    ]
  },
  {
    "id": "E7-Q31",
    "exam": 7,
    "no": 31,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "Which components make up the physical address of a block on a disk?",
    "options": [
      "The file name and the block's offset inside the file.",
      "Cylinder number, track (surface) number, and block number within the track.",
      "Only a single block number counted over the whole disk surface.",
      "The RAM address where the block is buffered."
    ],
    "answer": "B",
    "explanation": "Hardware block address = (cylinder, track/surface, block). The address is given to the disk controller, which moves the arm (seek) and waits for the block to rotate under the head. [Question bank: Ch.6 Q.3]",
    "notes": [
      "That is a logical address used by the file system.",
      null,
      "The hardware address has cylinder, surface/track and block parts.",
      "That is a memory address, not a disk address."
    ],
    "qb": "6-3"
  },
  {
    "id": "E7-Q32",
    "exam": 7,
    "no": 32,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "In which ways can the disk blocks of a file be allocated?",
    "options": [
      "Contiguous, linked or indexed allocation.",
      "Only linked or indexed allocation.",
      "Only contiguous allocation.",
      "Manually, by the user for each record."
    ],
    "answer": "A",
    "explanation": "Contiguous: consecutive blocks (fast sequential reads, hard to extend). Linked: each block points to the next (easy to extend, reserves pointer space). Indexed: one or more index blocks hold pointers to the data blocks. Clusters of consecutive blocks can be linked. [Question bank: Ch.6 Q.14]",
    "notes": [
      null,
      "Contiguous allocation is also possible.",
      "Linked and indexed allocation are also used.",
      "Allocation is handled by the system."
    ],
    "qb": "6-14"
  },
  {
    "id": "E7-Q33",
    "exam": 7,
    "no": 33,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "How is a DELETE on a file of records usually implemented?",
    "options": [
      "It is only marked as deleted; space is reclaimed later by reorganisation.",
      "The record's fields are overwritten with NULL values.",
      "The record is moved to the overflow file.",
      "The record is physically removed at once and all later records are shifted up."
    ],
    "answer": "A",
    "explanation": "Deletion marker (tombstone) approach: a bit flags the record as deleted; searches skip it; periodic REORGANIZE reclaims the space. Free slots may also be reused by later insertions. [Question bank: Ch.6 Q.17]",
    "notes": [
      null,
      "A deletion marker is used instead.",
      "Overflow files hold new insertions in ordered files.",
      "Shifting is far too expensive."
    ],
    "qb": "6-17"
  },
  {
    "id": "E7-Q34",
    "exam": 7,
    "no": 34,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "To keep overflow low, how full is a hashed file usually kept?",
    "options": [
      "95–100% full.",
      "About 70–80% full.",
      "About 30–40% full.",
      "About 50–60% full."
    ],
    "answer": "B",
    "explanation": "Leaving some free space in each bucket keeps collisions rare. Typical target load: 70–90%; the course uses 70–80%. [Question bank: Ch.6 Q.26]",
    "notes": [
      "Collisions and overflow would be frequent.",
      null,
      "That wastes too much space.",
      "This is lower than the usual target."
    ],
    "qb": "6-26"
  },
  {
    "id": "E7-Q35",
    "exam": 7,
    "no": 35,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "Which RAID level uses Hamming codes, so that errors can be both detected and corrected?",
    "options": [
      "RAID 1.",
      "RAID 3.",
      "RAID 5.",
      "RAID 2."
    ],
    "answer": "D",
    "explanation": "RAID 2 stripes bits and stores Hamming-code check bits on extra disks (error detection and correction). It is not used in practice because modern disks have built-in ECC. [Question bank: Ch.6 Q.33]",
    "notes": [
      "RAID 1 uses mirroring.",
      "RAID 3 uses a single parity disk with bit-interleaving.",
      "RAID 5 uses block-interleaved distributed parity.",
      null
    ],
    "qb": "6-33"
  },
  {
    "id": "E7-Q36",
    "exam": 7,
    "no": 36,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "Which Oracle index type reverses the bytes of each key (e.g. 103 is stored as 301) to spread insertions over many leaf blocks?",
    "options": [
      "A bitmap index.",
      "A function-based index.",
      "A reverse key index.",
      "A descending index."
    ],
    "answer": "C",
    "explanation": "With sequence-generated keys, new entries all go to the right-most leaf (a hot block). Reversing the key bytes distributes them across the index; range scans on the key are no longer efficient. [Question bank: Ch.6 Q.61]",
    "notes": [
      "It stores a bitmap per key value.",
      "It indexes the value of an expression such as UPPER(name).",
      null,
      "It only sorts keys in descending order."
    ],
    "qb": "6-61"
  },
  {
    "id": "E7-Q37",
    "exam": 7,
    "no": 37,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "A file has r = 5,000 records of R = 102 bytes (Id 10, Name 40, BirthDate 10, Address 30, Dept 4, Salary 8). The block size is B = 1,024 bytes and a block pointer is P = 8 bytes. How many blocks are needed under Unspanned/Contiguous, Unspanned/Linked, Spanned/Contiguous and Spanned/Linked storage respectively?",
    "options": [
      "500, 500, 499, 502",
      "500, 556, 498, 502",
      "499, 502, 500, 556",
      "500, 556, 499, 502"
    ],
    "answer": "D",
    "explanation": "Unspanned/contiguous: bfr = ⌊1024/102⌋ = 10 → b = 500. Unspanned/linked: bfr = ⌊(1024 − 8)/102⌋ = 9 → ⌈5000/9⌉ = 556. Spanned/contiguous: ⌈5000 × 102 / 1024⌉ = ⌈498.05⌉ = 499. Spanned/linked: ⌈510,000 / 1016⌉ = ⌈501.97⌉ = 502. [Question bank: Ch.6 Q.66]",
    "notes": [
      "Linked allocation reserves P bytes per block: bfr = ⌊1016/102⌋ = 9, not 10.",
      "The number of blocks must be rounded UP: ⌈510,000/1,024⌉ = 499.",
      "The spanned and unspanned values are swapped.",
      null
    ],
    "qb": "6-66"
  },
  {
    "id": "E7-Q38",
    "exam": 7,
    "no": 38,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "An UNORDERED file has r = 200,000 records of R = 200 bytes; B = 4,096 bytes. A secondary index is built on a key field with V = 12 bytes and P = 4 bytes. How many block accesses does a search for one record need on average with this index?",
    "options": [
      "11",
      "10",
      "14",
      "5,000"
    ],
    "answer": "A",
    "explanation": "A secondary index on a key is dense: r<sub>i</sub> = 200,000. R<sub>i</sub> = 12 + 4 = 16 → bfr<sub>i</sub> = 256 → b<sub>i</sub> = ⌈200,000/256⌉ = 782. Binary search: ⌈log<sub>2</sub> 782⌉ = 10, plus 1 data block = 11. [Question bank: Ch.6 Q.71]",
    "notes": [
      null,
      "One more access is needed to read the data block.",
      "Binary search on the data file is impossible: the file is not ordered on this field.",
      "That is a linear search: b/2 = 10,000/2."
    ],
    "qb": "6-71"
  },
  {
    "id": "E7-Q39",
    "exam": 7,
    "no": 39,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "Why must a database normally be kept on disk (secondary storage) rather than only in main memory?",
    "options": [
      "Disks are faster than RAM for random access.",
      "RAM is volatile and too small and costly; disks are persistent and cheap.",
      "RAM cannot store numbers and strings.",
      "The CPU can read data directly from disk without copying it into memory."
    ],
    "answer": "B",
    "explanation": "Data on disk persist after power loss and capacity is cheap, but each access costs a block transfer. That is why the DBMS works in blocks, uses buffers and builds indexes to reduce the number of I/Os.",
    "notes": [
      "Disk access takes milliseconds, RAM nanoseconds.",
      null,
      "RAM can store any data; the problem is volatility and size.",
      "Disk blocks must first be copied into main-memory buffers."
    ]
  },
  {
    "id": "E7-Q40",
    "exam": 7,
    "no": 40,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "Static hashing uses M = 7 buckets and h(K) = K mod 7. Which keys collide in the same bucket?",
    "options": [
      "9 and 31.",
      "15 and 24.",
      "15 and 36.",
      "20 and 33."
    ],
    "answer": "C",
    "explanation": "h(K) = K mod M gives the bucket number. 15 mod 7 = 1 and 36 mod 7 = 1, so these two keys collide; collisions are handled by chaining overflow blocks.",
    "notes": [
      "9 mod 7 = 2 but 31 mod 7 = 3.",
      "15 mod 7 = 1 but 24 mod 7 = 3.",
      null,
      "20 mod 7 = 6 but 33 mod 7 = 5."
    ]
  },
  {
    "id": "E7-Q41",
    "exam": 7,
    "no": 41,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "Why is RAID 5 generally preferred to RAID 4?",
    "options": [
      "RAID 5 is mirroring, which is always faster than parity.",
      "RAID 4 tolerates two simultaneous disk failures and RAID 5 none.",
      "RAID 4's dedicated parity disk is a write bottleneck; RAID 5 spreads parity.",
      "RAID 5 needs no parity at all, so it can store more data."
    ],
    "answer": "C",
    "explanation": "Both use block-level striping with one parity block per stripe and capacity (N − 1)·C. In RAID 4 every small write touches the parity disk; RAID 5 rotates parity across disks (exam trap 9).",
    "notes": [
      "Mirroring is RAID 1.",
      "Both tolerate exactly one failed disk; RAID 6 tolerates two.",
      null,
      "RAID 5 uses one disk's worth of parity: capacity (N−1)·C."
    ]
  },
  {
    "id": "E7-Q42",
    "exam": 7,
    "no": 42,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "What is the purpose of double buffering when a program reads many consecutive disk blocks?",
    "options": [
      "Every block is written to two disks so that one copy survives a disk crash.",
      "The block size is doubled so that each read transfers twice as much data.",
      "Each dirty page is written twice to guarantee durability.",
      "Processing one buffer while the next block is read into the other."
    ],
    "answer": "D",
    "explanation": "Double buffering lets CPU work and the I/O of the next block run in parallel. The buffer manager additionally pins pages in use, tracks dirty pages and uses a replacement policy such as LRU.",
    "notes": [
      "That is mirroring (RAID 1).",
      "The block size does not change.",
      "Dirty pages are written once when they are replaced or flushed.",
      null
    ]
  },
  {
    "id": "E7-Q43",
    "exam": 7,
    "no": 43,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "A linear-hashing file started with M = 4 buckets; it is at level i = 0 and the split pointer is p = 1 (bucket 0 has already been split). Now an insertion overflows bucket 3. Which bucket is split?",
    "options": [
      "Bucket 3, because it is the one that overflowed.",
      "No bucket is split; the directory is doubled instead.",
      "Bucket 1, the bucket pointed to by p.",
      "All four buckets are split at once and i becomes 1."
    ],
    "answer": "C",
    "explanation": "Linear hashing splits buckets in linear order regardless of where the overflow occurred. Splitting bucket p uses h<sub>i+1</sub>(K) = K mod (M·2<sup>i+1</sup>); when p reaches M·2<sup>i</sup> the round ends: i := i + 1, p := 0.",
    "notes": [
      "In linear hashing the split always happens at bucket p (exam trap 8); bucket 3 gets an overflow block for now.",
      "Linear hashing has no directory.",
      null,
      "Buckets are split one at a time, in order."
    ]
  },
  {
    "id": "E7-Q44",
    "exam": 7,
    "no": 44,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "In a B+-Tree index, what structural operation occurs when an Internal Node splits versus when a Leaf Node splits?",
    "options": [
      "At the leaf level, the middle key is copied to the parent and retained in the leaf; at the internal level, the middle key is promoted (moved up) to the parent and removed from the node.",
      "At both leaf and internal levels, the middle key is copied to the parent node.",
      "Internal nodes never split because they have infinite capacity.",
      "Leaf nodes do not maintain pointers to adjacent sibling nodes."
    ],
    "answer": "A",
    "explanation": "At the leaf level, data records are kept, so the middle key is copied to the parent and retained in the leaf. At the internal level, keys only guide tree routing, so the middle key is promoted (moved up) to the parent and removed from the internal node.",
    "distractors": "{{1}} ignores the fundamental distinction between leaf and internal splits. {{2}} and {{3}} are false."
  },
  {
    "id": "E7-Q45",
    "exam": 7,
    "no": 45,
    "chapter": "7",
    "lo": "L.O.3.3",
    "question": "Which list best describes the TYPES of security issues in databases?",
    "options": [
      "Only user accounts and passwords.",
      "Only technical issues of the computer system and its network.",
      "Only the encryption of data sent over the network between client and server.",
      "Legal/ethical, policy and system-related issues, and multiple security levels."
    ],
    "answer": "D",
    "explanation": "Types of security: legal/ethical (right to access information), policy (government, institution), system-related (at which level a function is enforced: hardware, OS, DBMS) and the need to classify data and users into security levels. [Question bank: Ch.7 Q.1]",
    "notes": [
      "Authentication is one mechanism among many.",
      "Legal, ethical and policy issues are also part of database security.",
      "Encryption is one countermeasure, not a type of issue.",
      null
    ],
    "qb": "7-1"
  },
  {
    "id": "E7-Q46",
    "exam": 7,
    "no": 46,
    "chapter": "7",
    "lo": "L.O.3.3",
    "question": "What must an account have in order to create a view?",
    "options": [
      "The SELECT privilege on every relation used in the view definition.",
      "The ALTER privilege on the tables involved.",
      "Ownership of at least one of the tables used in the view definition.",
      "The GRANT OPTION from the DBA."
    ],
    "answer": "A",
    "explanation": "The creator of a view becomes its owner but only receives the privileges it holds on the underlying tables; therefore it must have SELECT on all of them. It can grant the view to others only if it holds those privileges WITH GRANT OPTION. [Question bank: Ch.7 Q.20]",
    "notes": [
      null,
      "ALTER is not needed to define a view.",
      "Ownership is not required; SELECT privilege is.",
      "GRANT OPTION is needed only to pass privileges on to others."
    ],
    "qb": "7-20"
  },
  {
    "id": "E7-Q47",
    "exam": 7,
    "no": 47,
    "chapter": "7",
    "lo": "L.O.3.3",
    "question": "Using MAC with S > C > U, a user with clearance U runs `SELECT * FROM MISSION;` on the multilevel relation below (Name is the apparent key). What does the user see?",
    "code": "MISSION(Name, C_Name, Target, C_Target, Cost, C_Cost, TC)\n('Atlas',  U, 'Port', U, 500, C, C)\n('Boreas', C, 'Base', S, 800, C, S)",
    "options": [
      "Both tuples, with values above U replaced by NULL.",
      "One tuple: ('Atlas', 'Port', 500) with TC = C.",
      "One tuple: ('Atlas', U, 'Port', U, NULL, U, TC = U).",
      "No tuples, because both tuples contain C-level data."
    ],
    "answer": "C",
    "explanation": "A user at level L sees only tuples whose apparent key is classified ≤ L; attribute values classified above L are shown as NULL and TC is lowered to the user's level. Atlas: Cost (C) → NULL. Boreas: key at C → invisible. [Question bank: Ch.7 Q.35]",
    "notes": [
      "Boreas's apparent key is classified C, so the whole tuple is filtered.",
      "Cost is classified C, so it is hidden from a U user.",
      null,
      "Atlas has U-level key and Target, so it is visible."
    ],
    "qb": "7-35"
  },
  {
    "id": "E7-Q48",
    "exam": 7,
    "no": 48,
    "chapter": "7",
    "lo": "L.O.3.3",
    "question": "Which statement correctly distinguishes plaintext from ciphertext?",
    "options": [
      "Plaintext is the encrypted data, while ciphertext is the original readable data.",
      "Plaintext is the readable original; ciphertext is its encrypted, unreadable form.",
      "Plaintext is the encryption key and ciphertext the decryption key.",
      "Both denote encrypted content produced by different algorithms."
    ],
    "answer": "B",
    "explanation": "A cryptosystem consists of an encryption algorithm (plaintext → ciphertext with key K<sub>E</sub>) and a decryption algorithm (ciphertext → plaintext with key K<sub>D</sub>). [Question bank: Ch.7 Q.46]",
    "notes": [
      "The two terms are swapped.",
      null,
      "Both are messages, not keys.",
      "Plaintext is not encrypted."
    ],
    "qb": "7-46"
  },
  {
    "id": "E7-Q49",
    "exam": 7,
    "no": 49,
    "chapter": "7",
    "lo": "L.O.3.3",
    "question": "How does Triple DES (3DES) encrypt a message m, and what property does it have?",
    "options": [
      "c = E<sub>k3</sub>(D<sub>k2</sub>(E<sub>k1</sub>(m))); k1 = k2 gives DES compatibility; 3 different keys are allowed.",
      "c = E<sub>k3</sub>(E<sub>k2</sub>(E<sub>k1</sub>(m))): three encryptions, and the three keys must all be different.",
      "It simply runs DES three times in a row with one and the same key.",
      "c = D<sub>k2</sub>(D<sub>k1</sub>(m)), using two keys and two decryption steps."
    ],
    "answer": "A",
    "explanation": "3DES (EDE) applies DES three times. Choosing k1 = k2 makes the first two steps cancel, giving ordinary DES (backward compatibility). Key lengths of 2 or 3 independent keys give 112 or 168 bits. [Question bank: Ch.7 Q.51]",
    "notes": [
      null,
      "The middle step is a DECRYPTION; equal keys are allowed.",
      "Using one key three times would equal single DES.",
      "3DES has three steps, encrypt-decrypt-encrypt."
    ],
    "qb": "7-51"
  },
  {
    "id": "E7-Q50",
    "exam": 7,
    "no": 50,
    "chapter": "7",
    "lo": "L.O.3.3",
    "question": "What problem does a digital certificate solve?",
    "options": [
      "It makes encryption faster.",
      "It removes the need for private keys.",
      "It allows data to be decrypted without knowing the private key.",
      "It assures that a public key really belongs to the intended person."
    ],
    "answer": "D",
    "explanation": "Public-key cryptography fails if an attacker substitutes his own public key. A certificate binds an identity to a public key and is signed by a trusted certificate authority, so others can verify that the key is genuine. [Question bank: Ch.7 Q.57]",
    "notes": [
      "Certificates do not affect speed.",
      "Private keys are still needed to decrypt and sign.",
      "Decryption always needs the correct key.",
      null
    ],
    "qb": "7-57"
  },
  {
    "id": "E7-Q51",
    "exam": 7,
    "no": 51,
    "chapter": "7",
    "lo": "L.O.3.3",
    "question": "What is the primary technical defense against SQL Injection attacks that guarantees user inputs are treated strictly as data literals rather than executable SQL syntax?",
    "options": [
      "Storing database passwords in MD5 hashes.",
      "Enabling SSL/TLS data transport encryption.",
      "Granting DBA role to all application connection pools.",
      "Using Prepared Statements (Parameterized Queries) where input parameters are bound to placeholders (?)."
    ],
    "answer": "D",
    "explanation": "Prepared Statements with Parameterized Queries (B) treat user inputs strictly as literal values, immunizing the parser from SQL injection.",
    "distractors": "{{0}}, {{1}} and {{2}} do not prevent injection parsing vulnerabilities."
  },
  {
    "id": "E7-Q52",
    "exam": 7,
    "no": 52,
    "chapter": "7",
    "lo": "L.O.3.3",
    "question": "Which inference-control technique adds random noise with zero mean to the data or to the statistical results, so that a tracker can no longer compute an individual's exact value?",
    "options": [
      "Polyinstantiation.",
      "Perturbation (data or output perturbation).",
      "Query-set overlap control.",
      "Partitioning the database into groups."
    ],
    "answer": "B",
    "explanation": "Besides query-size limits (k ≤ |Q| ≤ N − k), statistical databases use query-set overlap control, partitioning and perturbation. Perturbation keeps aggregate statistics approximately correct while destroying the exact arithmetic a tracker attack relies on.",
    "notes": [
      "Polyinstantiation belongs to multilevel (MAC) relations.",
      null,
      "It limits how many records a new query may share with earlier queries.",
      "It forbids queries that cut across group boundaries."
    ]
  },
  {
    "id": "E8-Q1",
    "exam": 8,
    "no": 1,
    "chapter": "1",
    "lo": "L.O.1.1",
    "question": "A company has moved from separate files to the Shared File Approach. Which group of problems STILL remains?",
    "options": [
      "Data can no longer be shared between the different applications.",
      "Data can no longer be stored in more than one file.",
      "Data redundancy and data inconsistency between the copies of the file.",
      "A rigid structure, physical data dependency and no concurrent access."
    ],
    "answer": "D",
    "explanation": "Sharing one file fixes redundancy and inconsistency, but the record layout is still fixed for all programs (rigid structure), programs still depend on the physical file format, and there is no concurrency control. The database approach removes these. [Question bank: Ch.1 Q.6]",
    "notes": [
      "Sharing data is the point of the shared file.",
      "Storage in several files is not the issue.",
      "These are exactly what sharing one file removes.",
      null
    ],
    "qb": "1-6"
  },
  {
    "id": "E8-Q2",
    "exam": 8,
    "no": 2,
    "chapter": "1",
    "lo": "L.O.1.1",
    "question": "The access-control mechanisms that a DBMS provides do NOT include which of the following?",
    "options": [
      "A concurrency-control and recovery system.",
      "A security system.",
      "An integrity system.",
      "A compiler for application source code."
    ],
    "answer": "D",
    "explanation": "A DBMS controls access to the database through a security system, an integrity system, a concurrency-control system, a recovery control system and a user-accessible catalog. Compiling host programs is not one of them. [Question bank: Ch.1 Q.15]",
    "notes": [
      "These protect data during shared use and failures.",
      "Security (authorisation) is part of controlled access.",
      "Integrity checking is part of controlled access.",
      null
    ],
    "qb": "1-15"
  },
  {
    "id": "E8-Q3",
    "exam": 8,
    "no": 3,
    "chapter": "1",
    "lo": "L.O.1.1",
    "question": "Order the three levels of the three-schema architecture from the LOWEST to the HIGHEST level of abstraction.",
    "options": [
      "Internal → conceptual → external.",
      "Internal → external → conceptual.",
      "Conceptual → internal → external.",
      "External → conceptual → internal."
    ],
    "answer": "A",
    "explanation": "Internal level: physical storage structures and access paths. Conceptual level: the whole database for all users (entities, relationships, constraints). External level: the views of individual user groups. [Question bank: Ch.1 Q.25]",
    "notes": [
      null,
      "External views are built on top of the conceptual schema.",
      "The internal level is the lowest (closest to storage).",
      "That is from highest to lowest."
    ],
    "qb": "1-25"
  },
  {
    "id": "E8-Q4",
    "exam": 8,
    "no": 4,
    "chapter": "1",
    "lo": "L.O.1.1",
    "question": "Which pair of languages are typical examples of a non-procedural DML / fourth-generation language (4GL)?",
    "options": [
      "Assembly and COBOL.",
      "SQL and QBE.",
      "C and Java.",
      "Network DML and hierarchical DML."
    ],
    "answer": "B",
    "explanation": "A non-procedural (declarative) DML lets the user state WHAT data are needed, not how to get them. SQL and Query-By-Example are the classic 4GL examples. [Question bank: Ch.1 Q.35]",
    "notes": [
      "These are procedural programming languages.",
      null,
      "These are general-purpose host languages.",
      "These are procedural, record-at-a-time DMLs."
    ],
    "qb": "1-35"
  },
  {
    "id": "E8-Q5",
    "exam": 8,
    "no": 5,
    "chapter": "1",
    "lo": "L.O.1.1",
    "question": "After a merger, a group must make an Oracle database and a SQL Server database work together and gradually migrate an old legacy system; its branches also use client/server databases. In the Data Management Systems Framework, which layer covers these problems?",
    "options": [
      "Layer 1 – Database Technologies.",
      "Layer 3 – Information Extraction & Sharing.",
      "Application Layer.",
      "Layer 2 – Interoperability & Migration."
    ],
    "answer": "D",
    "explanation": "Layer 2 (interoperability & migration) deals with heterogeneous databases, client/server databases and migration of legacy systems. Layer 1: core database technologies; Layer 3: information extraction & sharing. [Question bank: Ch.1 Q.46; Ch.1 Q.45]",
    "notes": [
      "Layer 1 covers database technologies such as distributed databases.",
      "Layer 3 covers data warehousing, data mining and similar analysis.",
      "The problem is integration of DBMSs, not a particular application.",
      null
    ],
    "qb": "1-46,1-45"
  },
  {
    "id": "E8-Q6",
    "exam": 8,
    "no": 6,
    "chapter": "1",
    "lo": "L.O.1.1",
    "question": "What is the main purpose of Data Mining?",
    "options": [
      "To coordinate the nodes of a distributed database.",
      "Discovering hidden patterns and rules in large volumes of data.",
      "To back up and restore the historical data of the enterprise.",
      "To rewrite SQL queries into more efficient ones."
    ],
    "answer": "B",
    "explanation": "Data mining (knowledge discovery) searches large data sets, often in a data warehouse, for patterns such as association rules, classifications and clusters that support decisions. [Question bank: Ch.1 Q.57]",
    "notes": [
      "That is distributed transaction management.",
      null,
      "That is backup/recovery.",
      "That is query optimisation."
    ],
    "qb": "1-57"
  },
  {
    "id": "E8-Q7",
    "exam": 8,
    "no": 7,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "What is the output of the requirements collection and analysis phase?",
    "options": [
      "Data requirements and functional requirements.",
      "The ER schema together with its constraints.",
      "The relations with their primary keys.",
      "The storage structures and indexes."
    ],
    "answer": "A",
    "explanation": "In requirements analysis, designers interview prospective users to record what data must be stored (data requirements) and which operations/transactions will be applied (functional requirements). [Question bank: Ch.2 Q.3]",
    "notes": [
      null,
      "That is the output of conceptual design.",
      "That is the output of logical design.",
      "That is the output of physical design."
    ],
    "qb": "2-3"
  },
  {
    "id": "E8-Q8",
    "exam": 8,
    "no": 8,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "The same ER diagram of CUSTOMER, ORDER and PRODUCT can be implemented on MySQL or on SQL Server without any change. Which property of the ER model does this show?",
    "options": [
      "Query optimisation by the ER model.",
      "Physical storage efficiency of the tables.",
      "Independence from any specific DBMS.",
      "Data security."
    ],
    "answer": "C",
    "explanation": "The conceptual schema describes the miniworld at a high level, independent of any DBMS; DBMS-specific choices are made only in logical and physical design. [Question bank: Ch.2 Q.8]",
    "notes": [
      "The ER model does not optimise queries.",
      "Storage belongs to physical design.",
      null,
      "Security is enforced by the DBMS, not by the ER model."
    ],
    "qb": "2-8"
  },
  {
    "id": "E8-Q9",
    "exam": 8,
    "no": 9,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "An ER diagram connects EMPLOYEE and PROJECT by two different relationship types: LEADS (1:N – a project has one leader) and WORKS_ON (M:N). Which statement is TRUE?",
    "options": [
      "Valid: two distinct relationships; LEADS gives PROJECT an FK, WORKS_ON becomes a relation.",
      "The two relationships should be merged into one because they link the same entity types.",
      "This is a fan trap.",
      "The diagram is wrong: two entity types may be linked by only one relationship type."
    ],
    "answer": "A",
    "explanation": "Between the same entity types there may be several relationship types with different semantics and instances (e.g. MANAGES and WORKS_FOR between EMPLOYEE and DEPARTMENT). Each is mapped by its own rule. [Question bank: Ch.2 Q.17; Ch.2 Q.94]",
    "notes": [
      null,
      "Their instances and constraints are different.",
      "A fan trap arises from two 1:N relationships fanning out from one entity, not from this.",
      "Several relationship types between the same entity types are allowed."
    ],
    "qb": "2-17,2-94"
  },
  {
    "id": "E8-Q10",
    "exam": 8,
    "no": 10,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "Formally, a specialization Z = {S1, …, Sn} of superclass G is TOTAL and DISJOINT when:",
    "options": [
      "Total: the number of subclasses n ≥ 2; disjoint: n = 1.",
      "Total: Si ∩ Sj = ∅; disjoint: S1 ∪ … ∪ Sn = G.",
      "Total: S1 ∪ … ∪ Sn = G; disjoint: Si ∩ Sj = ∅ for all i ≠ j.",
      "Total: every Si has the same number of entities."
    ],
    "answer": "C",
    "explanation": "Completeness compares the union of the subclasses with G (total if equal, partial if a proper subset). Disjointness requires the subclasses to be pairwise disjoint; otherwise they overlap. [Question bank: Ch.2 Q.52]",
    "notes": [
      "The number of subclasses decides neither property.",
      "The two conditions are swapped.",
      null,
      "Sizes of subclasses are irrelevant."
    ],
    "qb": "2-52"
  },
  {
    "id": "E8-Q11",
    "exam": 8,
    "no": 11,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "Which property holds for a relation in the formal relational model?",
    "options": [
      "Tuples are kept in insertion order and this order is part of the relation.",
      "Its tuples are unordered and no two tuples are identical, and each attribute value is atomic (or NULL).",
      "Two identical tuples may appear if they were inserted at different times.",
      "An attribute may hold a set of values, e.g. several phone numbers in one cell."
    ],
    "answer": "B",
    "explanation": "r(R) ⊆ dom(A1) × … × dom(An) is a set of tuples: no order, no duplicates. Values are atomic, which is the flat relational model (1NF).",
    "notes": [
      "A relation is a set; order is not part of it.",
      null,
      "A set contains no duplicates.",
      "That violates the atomicity required by 1NF."
    ]
  },
  {
    "id": "E8-Q12",
    "exam": 8,
    "no": 12,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "Which group consists of UNARY relational operations?",
    "options": [
      "UNION, INTERSECTION and DIFFERENCE.",
      "JOIN and DIVISION.",
      "SELECT (σ), PROJECT (π) and RENAME (ρ).",
      "CARTESIAN PRODUCT and OUTER JOIN."
    ],
    "answer": "C",
    "explanation": "Unary operations take a single relation: σ (rows), π (columns) and ρ (names). Binary operations: set operations, ×, joins, division. [Question bank: Ch.3 Q.2]",
    "notes": [
      "These are binary set operations.",
      "These take two relations.",
      null,
      "These take two relations."
    ],
    "qb": "3-2"
  },
  {
    "id": "E8-Q13",
    "exam": 8,
    "no": 13,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "In a query tree, what do the LEAF nodes and the INTERNAL nodes represent?",
    "options": [
      "Leaves are selection conditions; internal nodes are attribute lists.",
      "Leaves are operations; internal nodes are the input relations.",
      "Leaves: input relations; internal nodes: algebra operations.",
      "Both leaves and internal nodes are relations."
    ],
    "answer": "C",
    "explanation": "A query tree is executed bottom-up: an internal node is executed when its operands are available and is replaced by its result; the root produces the final result. [Question bank: Ch.3 Q.5]",
    "notes": [
      "Conditions and lists are parameters of the operations.",
      "The roles are swapped.",
      null,
      "Internal nodes are operations producing intermediate results."
    ],
    "qb": "3-5"
  },
  {
    "id": "E8-Q14",
    "exam": 8,
    "no": 14,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "Given R(A, B) = {(a, 1), (b, 2), (c, 3)} and S(A, B) = {(b, 2), (c, 4), (d, 1)}, what is R ∩ S?",
    "options": [
      "{(b, 2)}",
      "{(b, 2), (c, 4)}",
      "{(b, 2), (c, 3)}",
      "∅"
    ],
    "answer": "A",
    "explanation": "Intersection keeps tuples present in BOTH relations, comparing all attribute values; matching on A alone is not enough. [Question bank: Ch.3 Q.19]",
    "notes": [
      null,
      "(c, 4) is not in R.",
      "(c, 3) is not in S; S contains (c, 4).",
      "(b, 2) occurs in both relations."
    ],
    "qb": "3-19"
  },
  {
    "id": "E8-Q15",
    "exam": 8,
    "no": 15,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "Which operation does NOT require its two operands to be type (union) compatible?",
    "options": [
      "DIFFERENCE.",
      "INTERSECTION.",
      "UNION.",
      "JOIN."
    ],
    "answer": "D",
    "explanation": "Only the set operations ∪, ∩ and − need type-compatible operands. × and joins combine relations of any schemas. [Question bank: Ch.3 Q.33]",
    "notes": [
      "− requires type compatibility.",
      "∩ requires type compatibility.",
      "∪ requires the same degree and compatible domains.",
      null
    ],
    "qb": "3-33"
  },
  {
    "id": "E8-Q16",
    "exam": 8,
    "no": 16,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "STUDENT(StuID, Fname, Lname, Cohort) has key StuID. Which expression does NOT always return the correct number of students of cohort 2021?",
    "options": [
      "ℑ<sub>COUNT StuID</sub>(π<sub>StuID, Lname</sub>(σ<sub>Cohort=2021</sub>(STUDENT)))",
      "ℑ<sub>COUNT StuID</sub>(σ<sub>Cohort=2021</sub>(STUDENT))",
      "ℑ<sub>COUNT Lname</sub>(π<sub>Fname, Lname</sub>(σ<sub>Cohort=2021</sub>(STUDENT)))",
      "ℑ<sub>COUNT StuID</sub>(π<sub>StuID, Cohort</sub>(σ<sub>Cohort=2021</sub>(STUDENT)))"
    ],
    "answer": "C",
    "explanation": "π eliminates duplicates. Projecting on {Fname, Lname} merges two students with the same full name into one tuple, so the count may be too small. Projections that keep the key lose nothing. [Question bank: Ch.3 Q.41]",
    "notes": [
      "Correct: the projection keeps the key, so no tuple is lost.",
      "Correct: one tuple per student.",
      null,
      "Correct: the key StuID is kept."
    ],
    "qb": "3-41"
  },
  {
    "id": "E8-Q17",
    "exam": 8,
    "no": 17,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "The query 'list ALL employees supervised by James Borg at EVERY level (direct and indirect)' cannot be written in basic relational algebra. Why?",
    "options": [
      "Because UNION is not associative.",
      "Because Super_ssn may contain NULL values for the top-level employees.",
      "It is a recursive closure with an unknown number of levels, so it needs iteration.",
      "Because the relation EMPLOYEE cannot be joined with itself in relational algebra."
    ],
    "answer": "C",
    "explanation": "Recursive closure: we can compute subordinates at level 1, level 2, … and union them, but we cannot write one expression for 'all levels'. SQL:1999 added recursive queries (WITH RECURSIVE) for this. [Question bank: Ch.3 Q.45; Ch.3 Q.77]",
    "notes": [
      "UNION is associative.",
      "NULLs are not the obstacle.",
      null,
      "A self-join (with ρ) is allowed, but only for a fixed number of levels."
    ],
    "qb": "3-45,3-77"
  },
  {
    "id": "E8-Q18",
    "exam": 8,
    "no": 18,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "Using only relational algebra, which approach finds the SECOND-HIGHEST salary in EMPLOYEE?",
    "options": [
      "π<sub>Salary</sub>(EMPLOYEE) − ℑ<sub>MAX Salary</sub>(EMPLOYEE)",
      "E1 ← ρ<sub>E1</sub>(EMPLOYEE), E2 ← ρ<sub>E2</sub>(EMPLOYEE); LOWER ← π<sub>E1.Salary</sub>(σ<sub>E1.Salary &lt; E2.Salary</sub>(E1 × E2)); RESULT ← ℑ<sub>MIN Salary</sub>(LOWER)",
      "E1 ← ρ<sub>E1</sub>(EMPLOYEE), E2 ← ρ<sub>E2</sub>(EMPLOYEE); LOWER ← π<sub>E1.Salary</sub>(σ<sub>E1.Salary &lt; E2.Salary</sub>(E1 × E2)); RESULT ← ℑ<sub>MAX Salary</sub>(LOWER)",
      "E1 ← ρ<sub>E1</sub>(EMPLOYEE), E2 ← ρ<sub>E2</sub>(EMPLOYEE); LOWER ← π<sub>E1.Salary</sub>(σ<sub>E1.Salary &gt; E2.Salary</sub>(E1 × E2)); RESULT ← ℑ<sub>MAX Salary</sub>(LOWER)"
    ],
    "answer": "C",
    "explanation": "LOWER contains every salary that is smaller than at least one other salary, i.e. all salaries except the maximum. The maximum of LOWER is the second-highest salary. [Question bank: Ch.3 Q.72]",
    "notes": [
      "The operands are not type compatible (MAX_Salary vs Salary), and the result is a set, not one value.",
      "The minimum of LOWER is simply the lowest salary of the company.",
      null,
      "With >, LOWER holds every salary except the lowest, so its maximum is the HIGHEST salary."
    ],
    "qb": "3-72"
  },
  {
    "id": "E8-Q19",
    "exam": 8,
    "no": 19,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "In Relational Algebra, which group of operations are all COMMUTATIVE?",
    "options": [
      "Difference, Project, and Division.",
      "Union, Intersection, Natural Join, and cascaded Select.",
      "Difference, Union, and Cartesian Product.",
      "Project and Select."
    ],
    "answer": "B",
    "explanation": "In relational algebra, Union (R ∪ S = S ∪ R), Intersection (R ∩ S = S ∩ R), Join (R ⋈ S = S ⋈ R) and cascaded Select (σ_c1(σ_c2(R)) = σ_c2(σ_c1(R))) are all commutative.",
    "distractors": "{{0}} and {{2}} contain Difference (R − S ≠ S − R), which is not commutative. {{3}} contains Project, which is not commutative."
  },
  {
    "id": "E8-Q20",
    "exam": 8,
    "no": 20,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "Which statement about the SELECT operation σ of relational algebra is TRUE?",
    "options": [
      "The number of tuples returned by σ<sub>c</sub>(R) is always at least |R|.",
      "σ is commutative, a cascade of selections equals one selection with AND, and the degree is unchanged.",
      "σ can remove attributes from R, so the degree of the result is usually smaller than that of R.",
      "σ is a binary operation that always needs two operand relations."
    ],
    "answer": "B",
    "explanation": "σ filters rows horizontally: the schema (degree) is unchanged and at most |R| tuples survive. Because each condition is tested on the same tuple, selections commute and a chain of selections equals one selection whose condition is the AND of all of them; this is heuristic rule 1 (cascade of SELECT).",
    "notes": [
      "σ returns a subset of R, so |σ<sub>c</sub>(R)| ≤ |R| (selectivity ≤ 1).",
      null,
      "Removing columns is the job of π; σ keeps every attribute and only filters tuples.",
      "σ is a unary operation applied to a single relation."
    ]
  },
  {
    "id": "E8-Q21",
    "exam": 8,
    "no": 21,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "Which pair of heuristic optimisation rules is CORRECT?",
    "options": [
      "Apply projections only at the root so that no attribute is lost.",
      "Turn σ(R × S) into a join and run the most restrictive operations first.",
      "Perform Cartesian products as early as possible and selections as late as possible.",
      "Always join the two largest relations first."
    ],
    "answer": "B",
    "explanation": "Heuristic rules: split conjunctive selections; push σ down; order leaves so the most restrictive operations run first and Cartesian products are avoided; turn σ(R × S) into R ⋈ S; push π down. The optimised tree can then be evaluated with pipelining.",
    "notes": [
      "Projections are pushed down as far as possible to keep tuples narrow.",
      null,
      "The heuristics do the exact opposite.",
      "The most selective operations should come first."
    ]
  },
  {
    "id": "E8-Q22",
    "exam": 8,
    "no": 22,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "Which statement correctly distinguishes tuple relational calculus (TRC) from domain relational calculus (DRC)?",
    "options": [
      "DRC is strictly more expressive than relational algebra.",
      "TRC is procedural while DRC is declarative.",
      "TRC variables range over tuples, DRC variables over attribute domains.",
      "In TRC variables range over attribute domains and in DRC over whole tuples."
    ],
    "answer": "C",
    "explanation": "Relational calculus is based on first-order predicate logic and is non-procedural. SQL is largely based on TRC; QBE is based on DRC.",
    "notes": [
      "Safe relational calculus and the basic algebra have the same expressive power.",
      "Both calculi are declarative.",
      null,
      "The two are swapped."
    ]
  },
  {
    "id": "E8-Q23",
    "exam": 8,
    "no": 23,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "Who is responsible for keeping the contents of a view up to date?",
    "options": [
      "The user, who must refresh the view manually.",
      "Nobody; the view is refreshed only on COMMIT.",
      "The DBMS, not the user.",
      "A view never changes after it is created."
    ],
    "answer": "C",
    "explanation": "A view is defined by a query; the DBMS evaluates it (query modification) or maintains a materialised copy, so the view always reflects the current state of its base tables. [Question bank: Ch.4 Q.89]",
    "notes": [
      "A (non-materialised) view is recomputed by the DBMS when it is used.",
      "Visibility of committed data is not what keeps views current.",
      null,
      "A view always reflects the current base tables."
    ],
    "qb": "4-89"
  },
  {
    "id": "E8-Q24",
    "exam": 8,
    "no": 24,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "Which is NOT a typical use of triggers?",
    "options": [
      "Enforcing complex integrity constraints and business rules.",
      "Replacing indexes in order to speed up queries.",
      "Recording audit information about changes.",
      "Automatically computing derived column values."
    ],
    "answer": "B",
    "explanation": "Triggers (ECA rules) maintain derived data, enforce complex constraints/business rules, audit changes, and notify users or other systems. They do not improve query performance. [Question bank: Ch.4 Q.95]",
    "notes": [
      "A classic use of triggers.",
      null,
      "A classic use of triggers.",
      "A classic use of triggers."
    ],
    "qb": "4-95"
  },
  {
    "id": "E8-Q25",
    "exam": 8,
    "no": 25,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "In a DBMS that allows recursive triggers, why is the trigger below dangerous?",
    "code": "CREATE TRIGGER trg_stock\nAFTER UPDATE OF Qty ON STOCK\nFOR EACH ROW\nWHEN (NEW.Qty > 100)\nBEGIN\n  UPDATE STOCK SET Qty = :NEW.Qty + 10 WHERE ItemID = :NEW.ItemID;\nEND;",
    "options": [
      "Because the trigger body lacks a COMMIT.",
      "Because an AFTER UPDATE trigger may not have a WHEN clause.",
      "It updates the column that fires it, so the trigger fires endlessly.",
      "Because :NEW cannot be used in an AFTER trigger."
    ],
    "answer": "C",
    "explanation": "Every UPDATE of Qty fires the trigger, which updates Qty again (to a value still > 100), firing the trigger again – an infinite recursion. A trigger must not re-fire on its own changes. [Question bank: Ch.4 Q.103]",
    "notes": [
      "Triggers must not COMMIT; the statement's transaction does.",
      "WHEN clauses are allowed on row triggers.",
      null,
      ":NEW is readable in AFTER row triggers."
    ],
    "qb": "4-103"
  },
  {
    "id": "E8-Q26",
    "exam": 8,
    "no": 26,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "f_bonus(p_ssn) is a FUNCTION returning a NUMBER, and p_raise(p_ssn, p_pct) is a PROCEDURE. Which call is INVALID?",
    "options": [
      "`SELECT p_raise('123456789', 5) FROM dual;`",
      "`BEGIN p_raise('123456789', 5); END;`",
      "`SELECT f_bonus('123456789') FROM dual;`",
      "`EXECUTE p_raise('123456789', 5);`"
    ],
    "answer": "A",
    "explanation": "A procedure returns no value, so it cannot appear in an expression or a SELECT list; it is called with EXECUTE, CALL or inside a PL/SQL block. A function must be called within an expression, e.g. SELECT f_bonus(Ssn) FROM EMPLOYEE. [Question bank: Ch.4 Q.111; Ch.4 Q.112]",
    "notes": [
      null,
      "Calling a procedure from an anonymous block is valid.",
      "A function returns a value, so it can be used in SQL.",
      "A standard way to call a procedure."
    ],
    "qb": "4-111,4-112"
  },
  {
    "id": "E8-Q27",
    "exam": 8,
    "no": 27,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "PREREQ(CourseNo, PrereqNo) records direct prerequisites. How can standard SQL list ALL prerequisites of 'CO2013' at every level?",
    "options": [
      "A recursive query (WITH RECURSIVE), added in SQL:1999.",
      "It cannot be done with any DBMS mechanism.",
      "`SELECT * FROM PREREQ WHERE PrereqNo IS NOT NULL;`",
      "With one self-join of PREREQ."
    ],
    "answer": "A",
    "explanation": "The number of levels is unknown in advance, so this is a recursive closure. WITH RECURSIVE defines a base query and a recursive part joined until no new rows appear; Oracle also offers CONNECT BY PRIOR. [Question bank: Ch.4 Q.146]",
    "notes": [
      null,
      "Recursive queries (and Oracle's CONNECT BY) do it.",
      "That lists every direct prerequisite of every course.",
      "A fixed number of joins covers only a fixed number of levels."
    ],
    "qb": "4-146"
  },
  {
    "id": "E8-Q28",
    "exam": 8,
    "no": 28,
    "chapter": "5",
    "lo": "L.O.2.3",
    "question": "Which is NOT a goal of normalisation?",
    "options": [
      "Preventing spurious tuples when relations are joined.",
      "Minimising redundant stored data.",
      "Minimising insertion, deletion and modification anomalies.",
      "Reducing the number of joins needed in queries."
    ],
    "answer": "D",
    "explanation": "Normalisation splits relations, so queries usually need MORE joins. That is the price paid for less redundancy and fewer anomalies, and is why denormalisation is sometimes used for performance. [Question bank: Ch.5 Q.10]",
    "notes": [
      "Lossless join is a required property.",
      "A main goal of normalisation.",
      "A main goal of normalisation.",
      null
    ],
    "qb": "5-10"
  },
  {
    "id": "E8-Q29",
    "exam": 8,
    "no": 29,
    "chapter": "5",
    "lo": "L.O.2.3",
    "question": "F = {A → B, B → A, A → C, B → C}. Consider G1 = {A → B, B → A, A → C} and G2 = {A → B, B → A, B → C}. Which statement is TRUE?",
    "options": [
      "F has no minimal cover, because A and B determine each other.",
      "Neither is minimal, because a minimal cover must use fewer attributes than F.",
      "Only G1 is a minimal cover of F, because a minimal cover is always unique.",
      "G1 and G2 are both minimal covers of F; a minimal cover need not be unique."
    ],
    "answer": "D",
    "explanation": "Every set of FDs has an equivalent minimal set, but there may be several, depending on which redundant FD is removed. Here A → C is implied by A → B, B → C, and B → C by B → A, A → C. [Question bank: Ch.5 Q.28]",
    "notes": [
      "Every set of FDs has at least one minimal cover.",
      "Minimality concerns FDs, not the number of attributes.",
      "G2 is equivalent to F and minimal as well.",
      null
    ],
    "qb": "5-28"
  },
  {
    "id": "E8-Q30",
    "exam": 8,
    "no": 30,
    "chapter": "5",
    "lo": "L.O.2.3",
    "question": "On which concepts are Fourth Normal Form (4NF) and Fifth Normal Form (5NF) based?",
    "options": [
      "Both on partial dependencies.",
      "4NF on multivalued dependencies (MVDs); 5NF on join dependencies.",
      "4NF on full functional dependencies; 5NF on transitive dependencies.",
      "4NF on superkeys; 5NF on foreign keys."
    ],
    "answer": "B",
    "explanation": "4NF removes non-trivial MVDs whose left side is not a superkey; 5NF (project-join normal form) removes join dependencies not implied by keys. Join dependencies are hard to detect, so 5NF is rarely used in practice. [Question bank: Ch.5 Q.48]",
    "notes": [
      "Partial dependencies define 2NF.",
      null,
      "Those define 2NF and 3NF.",
      "Superkeys define BCNF; foreign keys define no normal form."
    ],
    "qb": "5-48"
  },
  {
    "id": "E8-Q31",
    "exam": 8,
    "no": 31,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "What is a BLOCK in data storage?",
    "options": [
      "The physical unit moved between disk and memory, holding one or more records.",
      "The unused space left between consecutive records on a disk track.",
      "A single data record of a file stored on disk.",
      "The total size of the buffer cache in main memory."
    ],
    "answer": "A",
    "explanation": "The block size B is fixed for each system (typically 512 to 8,192 bytes). Data are transferred between disk and memory in whole blocks, so costs are measured in block accesses. [Question bank: Ch.6 Q.4]",
    "notes": [
      null,
      "Unused space inside a block is not a block.",
      "A block usually holds several records.",
      "The buffer pool holds blocks, but a block is not the cache size."
    ],
    "qb": "6-4"
  },
  {
    "id": "E8-Q32",
    "exam": 8,
    "no": 32,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "What does the file descriptor (file header) contain?",
    "options": [
      "All the data of the records in the file.",
      "Field names and types, and the disk addresses of the file's blocks.",
      "A backup copy of the first data block of the file.",
      "The list of users and roles allowed to read or write the file."
    ],
    "answer": "B",
    "explanation": "The header contains the information needed by programs to access the records: addresses of the file's blocks, record format descriptions (field lengths, order, types, separators). [Question bank: Ch.6 Q.7]",
    "notes": [
      "Records are stored in the data blocks.",
      null,
      "The header is not a backup.",
      "That is access-control information."
    ],
    "qb": "6-7"
  },
  {
    "id": "E8-Q33",
    "exam": 8,
    "no": 33,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "What does the file operation FINDNEXT do?",
    "options": [
      "Finds the next record satisfying the condition and makes it current.",
      "It inserts a new record just after the current record.",
      "It moves the pointer back to the first record of the file.",
      "It reads the current record into a program variable."
    ],
    "answer": "A",
    "explanation": "Record-at-a-time operations: OPEN, RESET, FIND (LOCATE), FINDNEXT, READ (GET), DELETE, MODIFY, INSERT, CLOSE. Set-at-a-time: FINDALL, FIND n, FINDORDERED, REORGANIZE. [Question bank: Ch.6 Q.16]",
    "notes": [
      null,
      "That is INSERT.",
      "That is RESET.",
      "That is READ (GET)."
    ],
    "qb": "6-16"
  },
  {
    "id": "E8-Q34",
    "exam": 8,
    "no": 34,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "A collision-resolution method works as follows: 'starting from the occupied position given by the hash address, check the following positions in order until an unused position is found'. What is it called?",
    "options": [
      "An overflow file.",
      "Multiple hashing.",
      "Chaining.",
      "Open addressing."
    ],
    "answer": "D",
    "explanation": "Collision resolution: open addressing (linear probing to the next free slot), chaining (overflow locations linked by pointers), multiple hashing (a second hash function, then open addressing). [Question bank: Ch.6 Q.23]",
    "notes": [
      "That is not the probing method described.",
      "Multiple hashing applies a second hash function.",
      "Chaining keeps overflow positions/blocks linked to the bucket.",
      null
    ],
    "qb": "6-23"
  },
  {
    "id": "E8-Q35",
    "exam": 8,
    "no": 35,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "What did RAID originally stand for, and what was its goal?",
    "options": [
      "Rapid Allocation of Indexed Data – to allocate blocks faster.",
      "Random Access Indexed Disks – to speed up random searches on very large disks.",
      "Redundant Arrays of Inexpensive Disks – to close the speed gap between disks and CPU/memory.",
      "Reliable Array of Integrated Devices – to encrypt the data stored on each disk."
    ],
    "answer": "C",
    "explanation": "Processor and memory performance grew much faster than disk performance. RAID uses many disks in parallel (striping) for performance, and redundancy (mirroring, parity) for reliability. 'Inexpensive' is today often read as 'Independent'. [Question bank: Ch.6 Q.29]",
    "notes": [
      "Not the expansion of RAID.",
      "Not the expansion of RAID.",
      null,
      "Encryption is not RAID's goal."
    ],
    "qb": "6-29"
  },
  {
    "id": "E8-Q36",
    "exam": 8,
    "no": 36,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "What is the serious problem of a STATIC multilevel index?",
    "options": [
      "It takes more disk space than the data file it indexes.",
      "Insertions and deletions are costly because every level is an ordered file.",
      "It cannot be built on a key field, only on non-key fields.",
      "It cannot support range searches over the indexed field at all."
    ],
    "answer": "B",
    "explanation": "Keeping all levels physically ordered makes updates costly. Dynamic multilevel indexes – B-trees and B+-trees – leave free space in each node to absorb insertions and deletions. [Question bank: Ch.6 Q.55]",
    "notes": [
      "Index entries are much smaller than records.",
      null,
      "It can be built on any primary, clustering or secondary index.",
      "Ordered index levels support range searches."
    ],
    "qb": "6-55"
  },
  {
    "id": "E8-Q37",
    "exam": 8,
    "no": 37,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "What characterises an index-organized table (IOT) in Oracle?",
    "options": [
      "The table is stored using a hash function on its primary key.",
      "The rows are stored inside the primary-key B-tree index itself.",
      "The rows are stored in descending order of the key.",
      "The table contains only the indexed columns."
    ],
    "answer": "B",
    "explanation": "In an IOT the leaf blocks of the primary-key B-tree hold the full rows, so there is no separate heap table; primary-key lookups and range scans need fewer I/Os. [Question bank: Ch.6 Q.62]",
    "notes": [
      "That is a hash cluster.",
      null,
      "Order is that of the B-tree, not necessarily descending.",
      "The whole rows are stored."
    ],
    "qb": "6-62"
  },
  {
    "id": "E8-Q38",
    "exam": 8,
    "no": 38,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "Which index type does `CREATE INDEX cust_email_idx ON CUSTOMERS (LOWER(email));` create?",
    "options": [
      "A bitmap join index.",
      "A function-based index.",
      "A reverse key index.",
      "A descending index."
    ],
    "answer": "B",
    "explanation": "A function-based index stores the value of an expression (here LOWER(email)), so a query with WHERE LOWER(email) = '…' can use it. It may be a B-tree or a bitmap index. [Question bank: Ch.6 Q.64]",
    "notes": [
      "It is created with CREATE BITMAP INDEX … with a join.",
      null,
      "It is created with the REVERSE keyword.",
      "It is created with DESC on a column."
    ],
    "qb": "6-64"
  },
  {
    "id": "E8-Q39",
    "exam": 8,
    "no": 39,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "A file has 20,000 records of 64 bytes; B = 512 bytes and P = 8 bytes. It is stored UNSPANNED with LINKED allocation. How many blocks are needed?",
    "options": [
      "2,857",
      "2,540",
      "2,858",
      "2,500"
    ],
    "answer": "C",
    "explanation": "Linked allocation: bfr = ⌊(B − P)/R⌋ = ⌊504/64⌋ = 7 (instead of 8). b = ⌈20,000/7⌉ = ⌈2,857.1⌉ = 2,858. [Question bank: Ch.6 Q.67]",
    "notes": [
      "The number of blocks must be rounded up.",
      "Records are unspanned, so they cannot be split across blocks.",
      null,
      "Each block must reserve 8 bytes for the next-block pointer."
    ],
    "qb": "6-67"
  },
  {
    "id": "E8-Q40",
    "exam": 8,
    "no": 40,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "Why is the B+-Tree index structure strongly preferred over the plain B-Tree in most modern commercial DBMSs?",
    "options": [
      "Because B+-Tree internal nodes hold only search keys and tree pointers (no record data pointers), which greatly increases the fanout and keeps the tree very shallow; in addition, the leaf nodes are chained by next-leaf pointers, making range queries extremely fast.",
      "Because a B+-Tree stores all data in the root node.",
      "Because a B+-Tree never overflows a node when inserting data.",
      "Because the algorithmic cost of a B+-Tree is simpler than that of a binary tree."
    ],
    "answer": "A",
    "explanation": "B+-Tree internal nodes hold only (key, tree pointer) pairs, with no pointers to data records. Each block can therefore hold far more branches (large order p, high fanout), so the tree is very shallow (3–4 levels can index millions of records). In addition, every leaf has a P_next pointer to the next leaf, so a range search simply walks along the leaf level.",
    "distractors": "{{1}} is wrong because the root node is only the starting point. {{2}} is wrong because a B+-Tree still splits nodes when they are full. {{3}} is wrong because a B+-Tree is more complex than a binary tree."
  },
  {
    "id": "E8-Q41",
    "exam": 8,
    "no": 41,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "A disk rotates at 10,000 RPM, has an average seek time s = 5 ms, block size B = 8,192 bytes and transfer rate TR = 128 MB/s (1 MB = 10<sup>6</sup> bytes). What is the average time T = s + rd + btt to read one randomly located block?",
    "options": [
      "About 3.06 ms.",
      "About 8.06 ms.",
      "About 5.06 ms.",
      "About 11.06 ms."
    ],
    "answer": "B",
    "explanation": "T = s + rd + btt. Rotational delay is on average half a revolution: rd = 60/(2·RPM) = 60/20,000 s = 3 ms. Block transfer time btt = B/TR = 8,192/128,000,000 s ≈ 0.064 ms. Hence T ≈ 5 + 3 + 0.064 ≈ 8.06 ms; seek and rotation dominate, transfer is almost negligible.",
    "notes": [
      "Forgets the seek time s, the slowest (mechanical) component.",
      null,
      "Forgets the rotational delay rd.",
      "Uses a full revolution (6 ms) as rotational delay; the average rd is only half a revolution."
    ]
  },
  {
    "id": "E8-Q42",
    "exam": 8,
    "no": 42,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "In extendible hashing the directory has global depth d = 3. Inserting a record makes a bucket overflow; that bucket has local depth d′ = 2. What happens next?",
    "options": [
      "The directory is first doubled to 16 entries and then the bucket is split.",
      "All records of the file are rehashed with a new function h(K) = K mod 16.",
      "An overflow block is chained to the bucket, exactly as in static hashing.",
      "Only that bucket is split and d′ becomes 3; the directory is not doubled."
    ],
    "answer": "D",
    "explanation": "With d′ < d several directory entries (2<sup>d−d′</sup> = 2 here) already point to the same bucket, so there is room to split it without growing the directory. Doubling the directory is needed only when d′ = d (exam trap 7 of the storage chapter).",
    "notes": [
      "The directory doubles only when the overflowing bucket has d′ = d; doubling from d = 3 would also give 2<sup>4</sup> = 16 only after d becomes 4.",
      "Extendible hashing never rehashes the whole file; only the overflowing bucket is split.",
      "Dynamic hashing grows by splitting buckets, not by chaining overflow blocks.",
      null
    ]
  },
  {
    "id": "E8-Q43",
    "exam": 8,
    "no": 43,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "Which statement about magnetic disk geometry is CORRECT?",
    "options": [
      "A cylinder is the set of same-diameter tracks on all surfaces.",
      "Reading two tracks of the same cylinder requires a full seek between them.",
      "The block size is fixed by the disk hardware and cannot be chosen when the disk is formatted.",
      "A sector is the set of tracks with the same diameter on all surfaces."
    ],
    "answer": "A",
    "explanation": "Surfaces → tracks (concentric circles) → sectors (hardware arcs). Tracks at the same position on all surfaces form a cylinder. Data move between disk and memory in blocks.",
    "notes": [
      null,
      "The read/write heads are aligned, so no arm movement is needed within a cylinder.",
      "The block size is set when the disk is formatted/initialised, as a multiple of the sector size.",
      "That is a cylinder; a sector is an arc of one track."
    ]
  },
  {
    "id": "E8-Q44",
    "exam": 8,
    "no": 44,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "In a RAID 5 stripe the data blocks are D1 = 1011, D2 = 0110 and D3 = 1100, with parity P = D1 ⊕ D2 ⊕ D3. The disk holding D2 fails. What are P and the recovered D2?",
    "options": [
      "P = 1110, and D2 = 0101.",
      "P = 0001, but D2 cannot be recovered without a mirror copy.",
      "P = 0001 and D2 = 0110.",
      "P = 1101, and D2 = 0110."
    ],
    "answer": "C",
    "explanation": "1011 ⊕ 0110 = 1101; 1101 ⊕ 1100 = 0001 = P. Since x ⊕ x = 0, the lost block is the XOR of all surviving blocks of the stripe: 1011 ⊕ 1100 ⊕ 0001 = 0110.",
    "notes": [
      "Both values result from XOR mistakes.",
      "XOR parity is exactly what allows one lost block to be rebuilt.",
      null,
      "1101 is only D1 ⊕ D2; D3 must be included in the parity."
    ]
  },
  {
    "id": "E8-Q45",
    "exam": 8,
    "no": 45,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "Under random insertions and deletions, about how full are the nodes of a B+-tree on average in steady state?",
    "options": [
      "100%, because nodes are split only when completely full.",
      "Exactly 50%, the minimum occupancy.",
      "About 33%.",
      "About 69% (ln 2)."
    ],
    "answer": "D",
    "explanation": "Splitting leaves two half-full nodes; with random operations the average occupancy stabilises around ln 2 ≈ 0.69, which is used when estimating the number of levels.",
    "notes": [
      "After a split each node is only about half full.",
      "50% is the guaranteed minimum, not the typical average (exam trap 6).",
      "Occupancy never falls below half for non-root nodes.",
      null
    ]
  },
  {
    "id": "E8-Q46",
    "exam": 8,
    "no": 46,
    "chapter": "7",
    "lo": "L.O.3.3",
    "question": "What does the REFERENCES privilege on a relation R allow an account to do?",
    "options": [
      "Refer to R in integrity constraints (FKs); it may be limited to some attributes.",
      "Insert, delete and update tuples of R.",
      "Read all data of R.",
      "Grant its privileges on R to other accounts without the GRANT OPTION."
    ],
    "answer": "A",
    "explanation": "REFERENCES lets an account create a foreign key that references R. It is restricted because such a constraint can restrict deletions/updates in R. [Question bank: Ch.7 Q.16]",
    "notes": [
      null,
      "Those are separate privileges.",
      "That is SELECT.",
      "That requires the GRANT OPTION."
    ],
    "qb": "7-16"
  },
  {
    "id": "E8-Q47",
    "exam": 8,
    "no": 47,
    "chapter": "7",
    "lo": "L.O.3.3",
    "question": "Bell-LaPadula (no read up, no write down) and Biba (no read down, no write up) protect which properties, respectively?",
    "options": [
      "Bell-LaPadula protects integrity; Biba protects confidentiality.",
      "Bell-LaPadula protects availability; Biba protects continuity.",
      "Both protect the availability of data.",
      "Bell-LaPadula protects confidentiality; Biba protects integrity."
    ],
    "answer": "D",
    "explanation": "Bell-LaPadula prevents secrets from flowing to lower levels (confidentiality). Biba is its dual: low-integrity data may not flow upward and corrupt high-integrity data. [Question bank: Ch.7 Q.31]",
    "notes": [
      "The two are swapped.",
      "Neither model addresses availability.",
      "They control information flow, not availability.",
      null
    ],
    "qb": "7-31"
  },
  {
    "id": "E8-Q48",
    "exam": 8,
    "no": 48,
    "chapter": "7",
    "lo": "L.O.3.3",
    "question": "Using MAC with S > C > U, a user with clearance C runs `SELECT * FROM PROJECT;` on the multilevel relation below (Pname is the apparent key). Which Budget values does the user see for Orion and Vega?",
    "code": "PROJECT(Pname, C_P, Budget, C_B, Status, C_S, TC)\n('Orion', U, 300, U, 'Active', C, C)\n('Vega',  C, 900, S, 'Paused', C, S)",
    "options": [
      "Only Orion is visible, with Budget 300.",
      "NULL and 900.",
      "300 and 900.",
      "300 and NULL."
    ],
    "answer": "D",
    "explanation": "The C user sees both tuples because both apparent keys are classified ≤ C. Orion's Budget (U) is shown; Vega's Budget (S) is masked as NULL. [Question bank: Ch.7 Q.36]",
    "notes": [
      "Vega's apparent key is classified C, so the tuple is visible.",
      "Orion's Budget is classified U, which C may read.",
      "Vega's Budget is classified S, above C.",
      null
    ],
    "qb": "7-36"
  },
  {
    "id": "E8-Q49",
    "exam": 8,
    "no": 49,
    "chapter": "7",
    "lo": "L.O.3.3",
    "question": "Which parameters does DES use?",
    "options": [
      "64-bit blocks and a 56-bit key; breakable by brute force.",
      "128-bit blocks and a 256-bit key; secure against brute force.",
      "56-bit blocks and a 64-bit key.",
      "Variable block and key sizes."
    ],
    "answer": "A",
    "explanation": "DES (Data Encryption Standard) encrypts 64-bit blocks with a 56-bit key. Its short key made brute force practical, which led to 3DES and then AES. [Question bank: Ch.7 Q.50]",
    "notes": [
      null,
      "Those are AES-sized parameters.",
      "Block and key sizes are swapped.",
      "DES has fixed sizes."
    ],
    "qb": "7-50"
  },
  {
    "id": "E8-Q50",
    "exam": 8,
    "no": 50,
    "chapter": "7",
    "lo": "L.O.3.3",
    "question": "Which components does a digital certificate contain?",
    "options": [
      "A public key, the owner's identity information and digital signature(s).",
      "The account password and security label of the user.",
      "Only the public key.",
      "The owner's public key together with the matching private key."
    ],
    "answer": "A",
    "explanation": "A certificate binds an identity to a public key; the certificate authority signs it with its own private key so anyone can verify it with the CA's public key. [Question bank: Ch.7 Q.58]",
    "notes": [
      null,
      "Passwords are never placed in certificates.",
      "Identity information and a signature are also needed.",
      "A private key is never published."
    ],
    "qb": "7-58"
  },
  {
    "id": "E8-Q51",
    "exam": 8,
    "no": 51,
    "chapter": "7",
    "lo": "L.O.3.3",
    "question": "In statistical database security, why must the system apply the dual query-size control rule k <= |Q| <= N - k (where N is the total number of records and k is the minimum security threshold)?",
    "options": [
      "To ensure the Buffer cache is not overloaded when running sum functions.",
      "To speed up the computation of SUM and AVG functions.",
      "Because queries larger than N - k always cause numeric overflow.",
      "The lower bound k prevents an attacker from querying a single individual directly (|Q| = 1); the upper bound N - k prevents an attacker from subtracting a complement set from the overall total (|Q| = N - 1) to infer an individual's exact data."
    ],
    "answer": "D",
    "explanation": "The lower bound k stops an attacker from asking about a single individual (|Q| = 1). The upper bound N - k stops an attacker from asking for the total over all N individuals and subtracting the total over N - 1 individuals (the complement) to infer the exact value of the remaining individual.",
    "distractors": "{{0}}, {{1}} and {{2}} are wrong technical reasons about hardware and miss the true nature of the problem (Inference Control / Tracker Attack)."
  },
  {
    "id": "E8-Q52",
    "exam": 8,
    "no": 52,
    "chapter": "7",
    "lo": "L.O.3.3",
    "question": "A high-level process signals bits to a low-level process by either locking or not locking a shared table, and the low-level process detects the lock. What is this?",
    "options": [
      "Polyinstantiation.",
      "A tracker attack.",
      "A covert timing channel.",
      "A covert storage channel."
    ],
    "answer": "D",
    "explanation": "Covert channels transfer information outside legitimate communication paths. Storage channels change the state of a shared resource (files, locks, disk space); timing channels modulate timing.",
    "notes": [
      "Polyinstantiation means multiple tuples with the same apparent key at different levels.",
      "Tracker attacks target statistical databases.",
      "A timing channel modulates CPU time or access frequency instead of a shared resource's state.",
      null
    ]
  },
  {
    "id": "E9-Q1",
    "exam": 9,
    "no": 1,
    "chapter": "1",
    "lo": "L.O.1.1",
    "question": "Accounting needs the shared CUSTOMER file to have a tax-code field and be sorted by customer number, while Customer Care wants it sorted by date of last contact. Because both must use the same file, no structure satisfies both. Which weakness is this?",
    "options": [
      "No concurrency control.",
      "Rigid data structure.",
      "Physical data dependency.",
      "Data redundancy."
    ],
    "answer": "B",
    "explanation": "With a shared file, every program must accept one fixed record structure and ordering. A DBMS separates the stored structure from the external views each application needs. [Question bank: Ch.1 Q.7]",
    "notes": [
      "That is about simultaneous access.",
      null,
      "That is about programs having to change when the file format changes.",
      "Redundancy is storing the same fact several times."
    ],
    "qb": "1-7"
  },
  {
    "id": "E9-Q2",
    "exam": 9,
    "no": 2,
    "chapter": "1",
    "lo": "L.O.1.1",
    "question": "According to the course, DATA ABSTRACTION is made up of which two elements?",
    "options": [
      "The logical schema and the physical schema of the database.",
      "Data redundancy and data inconsistency.",
      "DDL and DML.",
      "Program–data independence and program–operation independence."
    ],
    "answer": "D",
    "explanation": "Program–data independence: the structure of data is stored in the catalog, separate from programs. Program–operation independence: an operation's interface is separated from its implementation. Together they let users see a conceptual representation without storage details. [Question bank: Ch.1 Q.18]",
    "notes": [
      "Schemas are levels of description, not the elements of data abstraction.",
      "These are problems of file systems.",
      "These are database languages.",
      null
    ],
    "qb": "1-18"
  },
  {
    "id": "E9-Q3",
    "exam": 9,
    "no": 3,
    "chapter": "1",
    "lo": "L.O.1.1",
    "question": "At which levels are object-based and record-based data models used to describe data?",
    "options": [
      "At the conceptual and external levels.",
      "Equally at all three levels of the architecture.",
      "Only at the external level.",
      "Only at the internal (physical) level."
    ],
    "answer": "A",
    "explanation": "Object-based (e.g. ER) and record-based (relational, network, hierarchical) models describe data at the conceptual and external levels; physical data models describe the internal level. [Question bank: Ch.1 Q.38]",
    "notes": [
      null,
      "Physical models are used at the internal level.",
      "They also describe the conceptual schema.",
      "The internal level uses physical data models."
    ],
    "qb": "1-38"
  },
  {
    "id": "E9-Q4",
    "exam": 9,
    "no": 4,
    "chapter": "1",
    "lo": "L.O.1.1",
    "question": "What does the term SCHEMA DIAGRAM refer to?",
    "options": [
      "The data in the database at a particular moment.",
      "The set of integrity constraints of the database.",
      "A database schema displayed as a drawing.",
      "The physical design of the storage system."
    ],
    "answer": "C",
    "explanation": "A schema diagram shows record types (relations) and their attributes, and sometimes some constraints, but not the data values. It displays only some aspects of the schema. [Question bank: Ch.1 Q.41]",
    "notes": [
      "That is a database state.",
      "Constraints are only part of a schema.",
      null,
      "That is the internal schema."
    ],
    "qb": "1-41"
  },
  {
    "id": "E9-Q5",
    "exam": 9,
    "no": 5,
    "chapter": "1",
    "lo": "L.O.1.1",
    "question": "An airline collects booking data from every sales channel into one central data warehouse, which the marketing, finance and operations departments analyse for decision making. Which layer of the Data Management Systems Framework is this?",
    "options": [
      "Layer 3 – Information Extraction & Sharing.",
      "Layer 2 – Interoperability & Migration.",
      "Supporting Layer.",
      "Layer 1 – Database Technologies."
    ],
    "answer": "A",
    "explanation": "Layer 3 contains technologies that extract and share information for analysis: data warehousing, data mining and related tools. [Question bank: Ch.1 Q.47]",
    "notes": [
      null,
      "Layer 2 covers heterogeneous/legacy integration and client/server.",
      "Data warehousing is a main information-sharing technology.",
      "Layer 1 covers core database technologies such as distributed databases."
    ],
    "qb": "1-47"
  },
  {
    "id": "E9-Q6",
    "exam": 9,
    "no": 6,
    "chapter": "1",
    "lo": "L.O.1.1",
    "question": "What is the main purpose of a Geographic Information System (GIS)?",
    "options": [
      "To manage multimedia data such as images and video.",
      "To control concurrent access in a distributed database.",
      "Managing, analysing and displaying location-based data.",
      "To store all historical data of an enterprise."
    ],
    "answer": "C",
    "explanation": "GIS handle spatial data (maps, coordinates, layers) together with descriptive attributes, supporting spatial queries and visual analysis. [Question bank: Ch.1 Q.58]",
    "notes": [
      "That is a multimedia database.",
      "That is distributed concurrency control.",
      null,
      "That is closer to a data warehouse."
    ],
    "qb": "1-58"
  },
  {
    "id": "E9-Q7",
    "exam": 9,
    "no": 7,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "Which phases of database design depend on the specific DBMS that will be used?",
    "options": [
      "Conceptual design.",
      "Only physical design.",
      "Logical design and physical design.",
      "Requirements collection and analysis."
    ],
    "answer": "C",
    "explanation": "Logical design (data model mapping) produces a schema in the implementation model of the chosen DBMS; physical design specifies storage structures, file organisation, indexes and access paths for that DBMS. [Question bank: Ch.2 Q.4]",
    "notes": [
      "The conceptual schema is DBMS-independent.",
      "Logical design already maps to the DBMS's implementation data model.",
      null,
      "Requirements are independent of any DBMS."
    ],
    "qb": "2-4"
  },
  {
    "id": "E9-Q8",
    "exam": 9,
    "no": 8,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "What naming conventions are used in ER diagrams?",
    "options": [
      "There are no conventions; any names may be used.",
      "Names should be abbreviated as much as possible to keep the diagram small.",
      "Verbs for entity types and nouns for relationship types.",
      "Nouns for entity types, verbs for relationship types; read left-to-right, top-down."
    ],
    "answer": "D",
    "explanation": "Entity type names are singular nouns (often in upper case); relationship names are verbs; attribute names are nouns. Choosing names so the diagram reads naturally improves communication with users. [Question bank: Ch.2 Q.31]",
    "notes": [
      "The course gives explicit conventions.",
      "Names should be meaningful, not cryptic.",
      "The other way round.",
      null
    ],
    "qb": "2-31"
  },
  {
    "id": "E9-Q9",
    "exam": 9,
    "no": 9,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "In a UML class diagram, a class is drawn as a box divided into three parts. In which order?",
    "options": [
      "Class name, then operations, then attributes.",
      "Primary key, then foreign keys, then constraints.",
      "Attributes, then class name, then operations.",
      "Class name, then attributes, then operations."
    ],
    "answer": "D",
    "explanation": "UML: entity type ↔ class (name / attributes / operations), relationship type ↔ association, relationship instance ↔ link, entity ↔ object. [Question bank: Ch.2 Q.32]",
    "notes": [
      "Attributes come before operations.",
      "UML classes do not have such compartments.",
      "The name is always at the top.",
      null
    ],
    "qb": "2-32"
  },
  {
    "id": "E9-Q10",
    "exam": 9,
    "no": 10,
    "chapter": "2",
    "lo": "L.O.2.1",
    "question": "PROPERTY_OWNER is a CATEGORY of the superclasses PERSON and COMPANY. Compare it with a superclass LEGAL_PARTY of a specialization into PERSON and COMPANY. Which statement is TRUE?",
    "options": [
      "Only property-owning persons/companies are in PROPERTY_OWNER; every person and company is a LEGAL_PARTY.",
      "A category and a superclass are just two names for the same modelling concept in EER diagrams.",
      "LEGAL_PARTY may contain only those persons and companies that own property.",
      "A category always contains more entities than the superclass it is compared with."
    ],
    "answer": "A",
    "explanation": "In a specialization, every subclass entity belongs to the superclass. In a category, each member comes from exactly one of the superclasses, and (if partial) only some of their entities belong to it. [Question bank: Ch.2 Q.60]",
    "notes": [
      null,
      "Their membership rules are opposite.",
      "Membership in LEGAL_PARTY does not depend on owning property.",
      "A category is a subset of the UNION of its superclasses."
    ],
    "qb": "2-60"
  },
  {
    "id": "E9-Q11",
    "exam": 9,
    "no": 11,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "How does the relational model treat an UPDATE that changes the PRIMARY KEY value of a tuple?",
    "options": [
      "As a delete followed by an insert.",
      "It always cascades the new value to every referencing table, whatever the FK definition.",
      "It can only violate the domain constraint of the key.",
      "It can never violate any constraint, because the tuple already exists."
    ],
    "answer": "A",
    "explanation": "Modifying an ordinary attribute can violate only its domain/NOT NULL; modifying an FK can violate referential integrity; modifying a PK is equivalent to a delete followed by an insert.",
    "notes": [
      null,
      "The behaviour depends on the declared ON UPDATE action; the default is to reject.",
      "Key, entity and referential integrity are all at risk.",
      "The new key may be NULL, duplicate an existing key, or orphan referencing tuples."
    ]
  },
  {
    "id": "E9-Q12",
    "exam": 9,
    "no": 12,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "By convention, which attribute names does the result of R1 ∪ R2 (and of R1 ∩ R2, R1 − R2) take?",
    "options": [
      "Those of the first operand, R1.",
      "New names generated by the system.",
      "Those of the second operand, R2.",
      "A combination of the names of both relations."
    ],
    "answer": "A",
    "explanation": "For type-compatible operands the result has the same attribute names as the first relation; ρ can be used to rename them. [Question bank: Ch.3 Q.16]",
    "notes": [
      null,
      "Names come from R1 unless renamed with ρ.",
      "The convention uses the first operand.",
      "No combined names are created."
    ],
    "qb": "3-16"
  },
  {
    "id": "E9-Q13",
    "exam": 9,
    "no": 13,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "Given R(A, B) = {(1, x), (2, y), (3, z)} and S(A, B) = {(2, y), (3, w), (5, z)}, what is R − S?",
    "options": [
      "{(1, x)}",
      "{(1, x), (2, y), (3, z)}",
      "{(1, x), (3, z)}",
      "{(3, w), (5, z)}"
    ],
    "answer": "C",
    "explanation": "R − S keeps the tuples of R that do not appear in S. Only (2, y) occurs in both. [Question bank: Ch.3 Q.20]",
    "notes": [
      "(3, z) is not in S – S contains (3, w); difference compares whole tuples.",
      "(2, y) is in S and must be removed.",
      null,
      "That is S − R."
    ],
    "qb": "3-20"
  },
  {
    "id": "E9-Q14",
    "exam": 9,
    "no": 14,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "STAFF(SID, Lvl) = {(S1, 3), (S2, 5), (S3, 7), (S4, NULL)} and BAND(Lvl, Name) has 3 tuples with Lvl = 2, 5, 6. How many tuples does STAFF ⋈<sub>STAFF.Lvl &gt; BAND.Lvl</sub> BAND return?",
    "options": [
      "8",
      "6",
      "12",
      "5"
    ],
    "answer": "D",
    "explanation": "S1 (3) > 2 → 1; S2 (5) > 2 → 1 (5 > 5 is false); S3 (7) > 2, 5, 6 → 3; S4 → 0. Total 5. [Question bank: Ch.3 Q.62]",
    "notes": [
      "S4 (NULL) matches nothing: comparisons with NULL are UNKNOWN.",
      "That would be the count for ≥ (S2 = 5 also matches BAND 5).",
      "That is the Cartesian product 4 × 3.",
      null
    ],
    "qb": "3-62"
  },
  {
    "id": "E9-Q15",
    "exam": 9,
    "no": 15,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "Which expression finds the department number(s) with the HIGHEST average salary?",
    "options": [
      "DAVG ← <sub>Dno</sub>ℑ<sub>AVERAGE Salary</sub>(EMPLOYEE); RESULT ← ℑ<sub>MAX Avg</sub>(DAVG)",
      "DAVG ← <sub>Dno</sub>ℑ<sub>AVERAGE Salary</sub>(EMPLOYEE); A1 ← ρ<sub>A1</sub>(DAVG), A2 ← ρ<sub>A2</sub>(DAVG); NOT_MAX ← π<sub>A1.Dno</sub>(σ<sub>A1.Avg &lt; A2.Avg</sub>(A1 × A2)); RESULT ← π<sub>Dno</sub>(DAVG) − NOT_MAX",
      "DAVG ← <sub>Dno</sub>ℑ<sub>AVERAGE Salary</sub>(EMPLOYEE); A1 ← ρ<sub>A1</sub>(DAVG), A2 ← ρ<sub>A2</sub>(DAVG); NOT_MAX ← π<sub>A1.Dno</sub>(σ<sub>A1.Avg &gt; A2.Avg</sub>(A1 × A2)); RESULT ← π<sub>Dno</sub>(DAVG) − NOT_MAX",
      "DAVG ← <sub>Dno</sub>ℑ<sub>AVERAGE Salary</sub>(EMPLOYEE); RESULT ← π<sub>Dno</sub>(σ<sub>Avg = MAX(Avg)</sub>(DAVG))"
    ],
    "answer": "B",
    "explanation": "An aggregate of an aggregate: first compute the average per department, then remove every department whose average is smaller than some other department's average (self-join + difference). [Question bank: Ch.3 Q.73]",
    "notes": [
      "This returns the highest average VALUE, not the department number(s).",
      null,
      "With >, NOT_MAX holds every department except the lowest, so the result is the department with the LOWEST average.",
      "σ cannot compare an attribute with an aggregate function."
    ],
    "qb": "3-73"
  },
  {
    "id": "E9-Q16",
    "exam": 9,
    "no": 16,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "Which relational-algebra expression lists the names of employees who earn MORE than their direct supervisor?",
    "options": [
      "E ← ρ<sub>E</sub>(EMPLOYEE), S ← ρ<sub>S</sub>(EMPLOYEE); RESULT ← π<sub>E.Fname, E.Lname</sub>(σ<sub>E.Ssn = S.Super_ssn AND E.Salary &gt; S.Salary</sub>(E × S))",
      "E ← ρ<sub>E</sub>(EMPLOYEE), S ← ρ<sub>S</sub>(EMPLOYEE); RESULT ← π<sub>E.Fname, E.Lname</sub>(σ<sub>E.Super_ssn = S.Ssn AND E.Salary &gt; S.Salary</sub>(E × S))",
      "π<sub>Fname, Lname</sub>(σ<sub>Salary &gt; AVG(Salary)</sub>(EMPLOYEE))",
      "π<sub>Fname, Lname</sub>(EMPLOYEE ⋈<sub>Super_ssn = Ssn AND Salary &gt; Salary</sub> EMPLOYEE)"
    ],
    "answer": "B",
    "explanation": "A self-join requires two renamed copies of EMPLOYEE. The condition has two parts: one links each employee to his or her supervisor, the other compares their salaries. [Question bank: Ch.3 Q.74]",
    "notes": [
      "The join condition is reversed: E is the supervisor of S, so this lists supervisors earning more than a subordinate.",
      null,
      "That compares with the average salary, not the supervisor's.",
      "Ambiguous attribute names: ρ is needed to tell the copies apart."
    ],
    "qb": "3-74"
  },
  {
    "id": "E9-Q17",
    "exam": 9,
    "no": 17,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "Consider X1 = π<sub>Fname, Lname</sub>(σ<sub>Salary &gt; 50000</sub>(EMPLOYEE)) and X2 = σ<sub>Salary &gt; 50000</sub>(π<sub>Fname, Lname</sub>(EMPLOYEE)). Which statement is TRUE?",
    "options": [
      "X2 is invalid: Salary no longer exists after the projection.",
      "X1 is invalid because one must project before selecting.",
      "Both always give the same result, but X2 is faster.",
      "They give different numbers of tuples but the same degree."
    ],
    "answer": "A",
    "explanation": "σ can only use attributes present in its operand. This is why optimisers push σ below π (and joins), never the other way when π removes the needed attributes. [Question bank: Ch.3 Q.76]",
    "notes": [
      null,
      "Selecting first is correct.",
      "X2 cannot be evaluated at all.",
      "X2 is not a valid expression."
    ],
    "qb": "3-76"
  },
  {
    "id": "E9-Q18",
    "exam": 9,
    "no": 18,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "What does ρ<sub>S(B1, B2)</sub>(R) do, for a relation R(A1, A2)?",
    "options": [
      "It keeps only the attributes B1 and B2.",
      "It joins R with a relation S on B1 and B2.",
      "It selects the tuples of R that satisfy B1 = B2.",
      "Renames the relation to S and its attributes to B1, B2."
    ],
    "answer": "D",
    "explanation": "ρ<sub>S(B1,…,Bn)</sub>(R) renames both relation and attributes, ρ<sub>S</sub>(R) only the relation and ρ<sub>(B1,…,Bn)</sub>(R) only the attributes. It is needed, for example, to join a relation with itself.",
    "notes": [
      "That would be a projection π.",
      "ρ is a unary operation.",
      "That would be a selection σ.",
      null
    ]
  },
  {
    "id": "E9-Q19",
    "exam": 9,
    "no": 19,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "Which set of operations is a complete set of relational algebra, i.e. all other operations can be expressed with them?",
    "options": [
      "{σ, π, ⋈, ÷}",
      "{σ, π, ∪, −, ×}",
      "{σ, π, ×}",
      "{∪, ∩, −}"
    ],
    "answer": "B",
    "explanation": "{σ, π, ∪, ρ, −, ×} is complete; ρ is often omitted. Others are shortcuts: R ∩ S = R − (R − S), R ⋈<sub>c</sub> S = σ<sub>c</sub>(R × S), and ÷ can be written with π, × and −.",
    "notes": [
      "Without ∪ and − set union and difference cannot be expressed.",
      null,
      "Union and difference cannot be derived from these.",
      "Without σ, π and × rows/columns cannot be selected and relations cannot be combined."
    ]
  },
  {
    "id": "E9-Q20",
    "exam": 9,
    "no": 20,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "Which algebraic equivalence is valid?",
    "options": [
      "π<sub>L1</sub>(π<sub>L2</sub>(R)) = π<sub>L2</sub>(π<sub>L1</sub>(R)) for any lists L1 and L2.",
      "π<sub>L</sub>(R − S) = π<sub>L</sub>(R) − π<sub>L</sub>(S) for any union-compatible R and S.",
      "π<sub>L1</sub>(π<sub>L2</sub>(R)) is valid when L2 ⊆ L1.",
      "π<sub>L1</sub>(π<sub>L2</sub>(R)) = π<sub>L1</sub>(R) whenever L1 ⊆ L2."
    ],
    "answer": "D",
    "explanation": "Cascade of projections: only the outermost list matters, provided each inner list contains it. This rule lets the optimiser push projections down the query tree.",
    "notes": [
      "π is not commutative: the inner list must contain the outer one.",
      "π does not distribute over set difference in general.",
      "Attributes removed by the inner projection cannot be projected again.",
      null
    ]
  },
  {
    "id": "E9-Q21",
    "exam": 9,
    "no": 21,
    "chapter": "3",
    "lo": "L.O.1.2",
    "question": "Which statement about query trees is CORRECT?",
    "options": [
      "The canonical tree is correct but inefficient; pipelining avoids temporary tables.",
      "The canonical tree is already optimal, so heuristic rules are only needed for nested queries.",
      "In a query tree the relations are internal nodes and the operations are leaves.",
      "Pipelining means writing each intermediate result to disk before the next operation starts."
    ],
    "answer": "A",
    "explanation": "The optimiser first produces the canonical (initial) tree, rewrites it with heuristic rules (push σ and π down, replace σ × by ⋈, order joins) and then evaluates it, preferably with pipelined evaluation.",
    "notes": [
      null,
      "The canonical tree builds a huge Cartesian product.",
      "Relations are leaves; operations are internal nodes executed bottom-up.",
      "That is materialization."
    ]
  },
  {
    "id": "E9-Q22",
    "exam": 9,
    "no": 22,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "Which values can a column of type BOOLEAN take in SQL?",
    "options": [
      "Only TRUE and FALSE, never NULL.",
      "TRUE, FALSE, or NULL (UNKNOWN).",
      "Only 0 and 1.",
      "TRUE, FALSE and ERROR."
    ],
    "answer": "B",
    "explanation": "Because of three-valued logic, the SQL BOOLEAN type has the values TRUE, FALSE and UNKNOWN (represented by NULL). [Question bank: Ch.4 Q.9]",
    "notes": [
      "SQL uses three-valued logic.",
      null,
      "Those are numbers.",
      "ERROR is not a truth value."
    ],
    "qb": "4-9"
  },
  {
    "id": "E9-Q23",
    "exam": 9,
    "no": 23,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "By which three criteria are triggers classified?",
    "options": [
      "The name, the data type and the scope of the trigger.",
      "The creator, the creation time and the privileges of the trigger.",
      "The table, the column and the index on which the trigger is defined.",
      "Event (INSERT/UPDATE/DELETE), timing (BEFORE/AFTER/INSTEAD OF), level (row/statement)."
    ],
    "answer": "D",
    "explanation": "A trigger is described by WHEN it fires (timing), WHICH statement fires it (event, possibly OF specific columns) and HOW OFTEN (once per row or once per statement). [Question bank: Ch.4 Q.96]",
    "notes": [
      "These describe variables, not triggers.",
      "These are metadata.",
      "These are schema objects.",
      null
    ],
    "qb": "4-96"
  },
  {
    "id": "E9-Q24",
    "exam": 9,
    "no": 24,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "Why should stored procedures and functions be used?",
    "options": [
      "They run only at the client side.",
      "Shared logic is stored once at the server, reducing client–server traffic.",
      "They make integrity constraints unnecessary.",
      "They remove the need for indexes on frequently queried columns."
    ],
    "answer": "B",
    "explanation": "Persistent stored modules are useful when the same logic is needed by several applications, to reduce data transfer between client and server, and to implement more complex derived data and constraints than views and assertions allow. [Question bank: Ch.4 Q.106]",
    "notes": [
      "They are stored and run at the DBMS server.",
      null,
      "Constraints are still declared.",
      "Indexes are still needed."
    ],
    "qb": "4-106"
  },
  {
    "id": "E9-Q25",
    "exam": 9,
    "no": 25,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "Rule: 'a library loan that is 30 days overdue must automatically be marked LOST'. Which statement is TRUE?",
    "options": [
      "It depends on elapsed time, so a periodic scheduled job is needed, not a trigger.",
      "It is a referential integrity constraint between LOAN and BOOK.",
      "A trigger on INSERT/UPDATE of LOAN enforces it.",
      "It needs to be checked only in the application when a librarian opens the record."
    ],
    "answer": "A",
    "explanation": "Triggers fire only on database events (DML, DDL, system events). Rules triggered by elapsed time need a scheduler (e.g. DBMS_SCHEDULER job) that runs periodically. [Question bank: Ch.4 Q.115]",
    "notes": [
      null,
      "It is a time-dependent business rule.",
      "No DML statement occurs at the moment the loan becomes overdue.",
      "The status must change even if nobody opens the record."
    ],
    "qb": "4-115"
  },
  {
    "id": "E9-Q26",
    "exam": 9,
    "no": 26,
    "chapter": "4",
    "lo": "L.O.3.1",
    "question": "In Oracle, a BEFORE INSERT … FOR EACH ROW trigger sets :NEW.Qty to 1 whenever the inserted Qty is less than 1, and the column has CHECK (Qty >= 1). A user inserts a row with Qty = -5. What is the result?",
    "options": [
      "It raises a mutating-table error.",
      "It is rejected by the CHECK constraint before the trigger can run.",
      "It succeeds with Qty = 1: BEFORE row triggers run before constraints are checked.",
      "It succeeds with Qty = -5, because CHECK has priority over triggers."
    ],
    "answer": "C",
    "explanation": "Order for each row: BEFORE row trigger → integrity constraint checks → write the row → AFTER row trigger. BEFORE triggers are therefore used to clean values before constraints are checked. [Question bank: Ch.4 Q.147]",
    "notes": [
      "The trigger only modifies :NEW, it does not query the table.",
      "Constraints are checked after BEFORE row triggers.",
      null,
      "The CHECK would reject -5; the trigger already changed it."
    ],
    "qb": "4-147"
  },
  {
    "id": "E9-Q27",
    "exam": 9,
    "no": 27,
    "chapter": "5",
    "lo": "L.O.2.3",
    "question": "When is a relation considered WELL-STRUCTURED?",
    "options": [
      "It has as few attributes as possible, ideally two.",
      "Minimal redundancy and no anomalies on insert, update or delete.",
      "It has exactly one candidate key and no other unique attributes.",
      "It contains no NULL values in any of its tuples."
    ],
    "answer": "B",
    "explanation": "A well-structured relation avoids redundancy and therefore update anomalies; normalisation is the method for obtaining such relations. [Question bank: Ch.5 Q.11]",
    "notes": [
      "Fewer attributes do not guarantee a good structure.",
      null,
      "Several candidate keys are fine.",
      "NULLs are discouraged but are not the definition."
    ],
    "qb": "5-11"
  },
  {
    "id": "E9-Q28",
    "exam": 9,
    "no": 28,
    "chapter": "5",
    "lo": "L.O.2.3",
    "question": "What is the correct order of the steps of the minimal-cover algorithm?",
    "options": [
      "Reduce left-hand sides → remove redundant FDs → split right-hand sides.",
      "Split left-hand sides into single attributes → merge right-hand sides → remove redundancy.",
      "Remove redundant FDs → split right-hand sides → reduce left-hand sides.",
      "Split RHSs → remove extraneous LHS attributes → remove redundant FDs."
    ],
    "answer": "D",
    "explanation": "Algorithm: (1) make every RHS a single attribute; (2) for each X → A, remove B from X if (X − B) → A follows from F; (3) remove every FD implied by the others. Doing (3) before (2) may leave redundant FDs. [Question bank: Ch.5 Q.29]",
    "notes": [
      "Splitting the RHS must come first.",
      "Left-hand sides are reduced, not split.",
      "Redundancy is tested last, after LHS reduction.",
      null
    ],
    "qb": "5-29"
  },
  {
    "id": "E9-Q29",
    "exam": 9,
    "no": 29,
    "chapter": "5",
    "lo": "L.O.2.3",
    "question": "In the second key-finding algorithm (sets L, R, B), suppose L ∪ {A} is already found to be a candidate key. What about testing L ∪ {A, D}?",
    "options": [
      "It must still be tested because it may yield a smaller key.",
      "The sets L and R must be recomputed.",
      "No need: it contains a key, so it can only be a non-minimal superkey.",
      "D must be removed from the relation."
    ],
    "answer": "C",
    "explanation": "When L ∪ Bi is a candidate key, every L ∪ Bj with Bi ⊂ Bj is skipped: it is a superkey but not minimal. This pruning keeps the search small. [Question bank: Ch.5 Q.70]",
    "notes": [
      "A superset can never be smaller.",
      "They depend only on F.",
      null,
      "Attributes are not removed from R."
    ],
    "qb": "5-70"
  },
  {
    "id": "E9-Q30",
    "exam": 9,
    "no": 30,
    "chapter": "5",
    "lo": "L.O.2.3",
    "question": "Why do practitioners often stop normalising at 3NF instead of always going to BCNF?",
    "options": [
      "Because 3NF relations never contain any redundancy.",
      "Because BCNF can only be applied to relations with single-attribute keys.",
      "3NF synthesis keeps all FDs and losslessness; BCNF may lose FDs.",
      "Because BCNF decompositions are never lossless."
    ],
    "answer": "C",
    "explanation": "Exam trap 10: normalising to the highest form is not always best. 3NF guarantees both lossless join and dependency preservation; BCNF guarantees only the former.",
    "notes": [
      "3NF may keep some redundancy when the right side is a prime attribute.",
      "BCNF applies to any relation.",
      null,
      "BCNF decompositions can always be made lossless."
    ]
  },
  {
    "id": "E9-Q31",
    "exam": 9,
    "no": 31,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "With linked allocation, B = 1,024 bytes, P = 8 bytes and records of R = 128 bytes, how many records fit in one block, and why?",
    "options": [
      "4, because half of each block is kept free.",
      "8, because the pointer is stored in the file header.",
      "7: each block reserves 8 bytes for the next-block pointer.",
      "16, because records are duplicated for safety."
    ],
    "answer": "C",
    "explanation": "Linked allocation: bfr = ⌊(B − P)/R⌋ = ⌊1016/128⌋ = 7, whereas contiguous allocation gives ⌊1024/128⌋ = 8. [Question bank: Ch.6 Q.15]",
    "notes": [
      "No such rule.",
      "Each block stores its own next-block pointer.",
      null,
      "Records are not duplicated."
    ],
    "qb": "6-15"
  },
  {
    "id": "E9-Q32",
    "exam": 9,
    "no": 32,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "Which file operation reads the blocks of a file in order of a specified field?",
    "options": [
      "OPEN.",
      "READ_ORDERED.",
      "REORGANIZE.",
      "FIND."
    ],
    "answer": "B",
    "explanation": "READ_ORDERED (FINDORDERED) retrieves all records in the order of a field. If the file is not sorted on that field, a sort is needed first. [Question bank: Ch.6 Q.18]",
    "notes": [
      "OPEN prepares the file for access.",
      null,
      "REORGANIZE reorganises the file, e.g. removing deleted records.",
      "FIND locates the first record satisfying a condition."
    ],
    "qb": "6-18"
  },
  {
    "id": "E9-Q33",
    "exam": 9,
    "no": 33,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "h(K) = K mod 7 on a table with positions 0–6. Positions 2, 3, 4 and 6 hold 9, 10, 4 and 13. Where is 16 placed with open addressing (linear probing)?",
    "options": [
      "Position 5.",
      "Position 0.",
      "Position 2.",
      "Position 6."
    ],
    "answer": "A",
    "explanation": "h(16) = 16 mod 7 = 2 → occupied; try 3 (occupied), 4 (occupied), 5 (free) → store at 5. [Question bank: Ch.6 Q.25]",
    "notes": [
      null,
      "Probing goes forward from 2 and finds 5 first.",
      "It is already occupied by 9.",
      "Probing stops at the first free position, which is 5."
    ],
    "qb": "6-25"
  },
  {
    "id": "E9-Q34",
    "exam": 9,
    "no": 34,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "Which property must a good hash function have?",
    "options": [
      "It always returns a value smaller than the number of records.",
      "It maps all keys to the same bucket for easier management.",
      "It spreads records uniformly over the buckets.",
      "It produces hash values that increase with the key."
    ],
    "answer": "C",
    "explanation": "Good hashing spreads keys evenly over the address space and keeps collisions rare; together with a fill of about 70–90% this keeps search near one block access. [Question bank: Ch.6 Q.28]",
    "notes": [
      "It must return a valid bucket number.",
      "That makes every search a sequential scan.",
      null,
      "Order preservation is not required."
    ],
    "qb": "6-28"
  },
  {
    "id": "E9-Q35",
    "exam": 9,
    "no": 35,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "Which RAID levels are used most widely today?",
    "options": [
      "RAID 2, RAID 3 and RAID 4.",
      "RAID 0, RAID 1 and RAID 5.",
      "RAID 4 and RAID 6 only.",
      "Only RAID 1."
    ],
    "answer": "B",
    "explanation": "RAID 0 for performance without redundancy, RAID 1 for easy rebuilding (e.g. logs), RAID 5 for large volumes with parity; RAID 6 is used when two failures must be tolerated. [Question bank: Ch.6 Q.36]",
    "notes": [
      "These are rarely used.",
      null,
      "RAID 4 is rarely used.",
      "Striping and parity levels are common too."
    ],
    "qb": "6-36"
  },
  {
    "id": "E9-Q36",
    "exam": 9,
    "no": 36,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "How does a bitmap index work in Oracle?",
    "options": [
      "It is another form of reverse key index.",
      "It can be created only on numeric columns of a table.",
      "One bitmap per key value points to many rows (also used for join indexes).",
      "Each index entry points to exactly one row of the table."
    ],
    "answer": "C",
    "explanation": "One bitmap per distinct value with one bit per row; suitable for columns with few distinct values in read-mostly data (warehouses). Bitmaps combine quickly with AND/OR. [Question bank: Ch.6 Q.63]",
    "notes": [
      "Reverse key indexes are B-trees with reversed bytes.",
      "Any low-cardinality column may be indexed.",
      null,
      "That describes a B-tree index on a unique key."
    ],
    "qb": "6-63"
  },
  {
    "id": "E9-Q37",
    "exam": 9,
    "no": 37,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "Which guideline is NOT appropriate when deciding which indexes to create?",
    "options": [
      "Index columns used to join tables.",
      "Index columns frequently used in ORDER BY.",
      "Create extra indexes on primary and unique keys.",
      "Consider the disk-write and maintenance cost of each index."
    ],
    "answer": "C",
    "explanation": "Primary-key and UNIQUE constraints already create indexes automatically. Foreign keys are often worth indexing. Each index must be justified against its update cost. [Question bank: Ch.6 Q.65]",
    "notes": [
      "Join columns are good candidates.",
      "This can avoid sorting.",
      null,
      "Every index slows down updates."
    ],
    "qb": "6-65"
  },
  {
    "id": "E9-Q38",
    "exam": 9,
    "no": 38,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "A file of r = 120,000 records of R = 150 bytes is ORDERED on its key; B = 2,048 bytes (unspanned). How many block accesses does a binary search for one record need?",
    "options": [
      "14",
      "13",
      "9,231",
      "4,616"
    ],
    "answer": "A",
    "explanation": "bfr = ⌊2048/150⌋ = 13; b = ⌈120,000/13⌉ = 9,231; binary search needs ⌈log<sub>2</sub> 9,231⌉ = 14 block accesses (2<sup>13</sup> = 8,192 < 9,231 ≤ 16,384). [Question bank: Ch.6 Q.69]",
    "notes": [
      null,
      "13 is the blocking factor, not the number of accesses.",
      "That is the number of blocks b.",
      "That is the average for a linear search, b/2."
    ],
    "qb": "6-69"
  },
  {
    "id": "E9-Q39",
    "exam": 9,
    "no": 39,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "A file of r = 250,000 records is ordered on the NON-key field Zip, which has 2,000 distinct values; B = 2,048 bytes. A clustering index uses 6-byte Zip values and 6-byte block pointers. How many index blocks are there, and how many block accesses does a search need?",
    "options": [
      "1,471 index blocks; 12 block accesses.",
      "12 index blocks; 5 block accesses.",
      "12 index blocks; 4 block accesses.",
      "11 index blocks; 5 block accesses."
    ],
    "answer": "B",
    "explanation": "R<sub>i</sub> = 6 + 6 = 12 → bfr<sub>i</sub> = ⌊2048/12⌋ = 170; r<sub>i</sub> = 2,000 → b<sub>i</sub> = ⌈2,000/170⌉ = 12. Binary search ⌈log<sub>2</sub> 12⌉ = 4, plus 1 data block = 5. [Question bank: Ch.6 Q.72]",
    "notes": [
      "A clustering index has one entry per DISTINCT value, not per record.",
      null,
      "One more access reads the first data block of the cluster.",
      "⌈2,000/170⌉ = 12, rounded up."
    ],
    "qb": "6-72"
  },
  {
    "id": "E9-Q40",
    "exam": 9,
    "no": 40,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "In the buffer pool, page P has pin count 0 and dirty bit 1; page Q has pin count 2. The replacement policy must choose a victim frame. Which statement is CORRECT?",
    "options": [
      "P is chosen and simply overwritten without writing to disk.",
      "Q is chosen because it has been used more often.",
      "Only P can be replaced, and it must be written to disk first.",
      "Both pages are written to disk and then both frames are freed."
    ],
    "answer": "C",
    "explanation": "Buffer manager: pin/unpin counts pages in use; the dirty bit marks modified pages; replacement policies (LRU, FIFO, clock) choose among unpinned pages, writing dirty ones back first.",
    "notes": [
      "Dirty pages must be flushed first, otherwise the update is lost.",
      "A pinned page (pin count > 0) can never be replaced.",
      null,
      "Only one victim is needed, and Q is in use."
    ]
  },
  {
    "id": "E9-Q41",
    "exam": 9,
    "no": 41,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "Why is inserting records into an ordered (sorted) file expensive, and what is the usual remedy?",
    "options": [
      "Insertion is as cheap as in a heap file, so no remedy is needed.",
      "The insertion requires a binary search of b blocks; the remedy is to use a larger block size.",
      "Insertions are expensive because records are hashed; the remedy is a heap file.",
      "Records must be shifted to keep the order; an overflow file is used."
    ],
    "answer": "D",
    "explanation": "Ordered file: equality search on the ordering field ⌈log<sub>2</sub> b⌉ I/Os, range scans are efficient, but insertions/deletions are costly. Overflow files and periodic reorganisation reduce the cost.",
    "notes": [
      "Heap files simply append; ordered files must keep the order.",
      "Locating the position is cheap (log<sub>2</sub> b); shifting the records is the cost.",
      "An ordered file does not hash.",
      null
    ]
  },
  {
    "id": "E9-Q42",
    "exam": 9,
    "no": 42,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "A server has six disks of 2 TB each. What is the usable capacity under RAID 5 and under RAID 6?",
    "options": [
      "10 TB and 8 TB.",
      "12 TB and 12 TB.",
      "6 TB and 6 TB.",
      "10 TB and 6 TB."
    ],
    "answer": "A",
    "explanation": "RAID 5: one parity block per stripe → (N − 1) × C = 5 × 2 = 10 TB, tolerates one failure. RAID 6: two parity blocks (P + Q) → (N − 2) × C = 8 TB, tolerates two failures.",
    "notes": [
      null,
      "That is RAID 0 striping without any redundancy.",
      "That is mirroring (N/2 × C).",
      "RAID 6 loses two disks' worth of capacity, not three."
    ]
  },
  {
    "id": "E9-Q43",
    "exam": 9,
    "no": 43,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "Why may records be of variable length, and how are their fields located?",
    "options": [
      "Fields of variable-length records are located by hashing the field name.",
      "Variable-length or optional fields; separators or offset arrays locate them.",
      "Records are always fixed-length in a DBMS; variable length occurs only in text files.",
      "Variable-length records must always use spanned blocking."
    ],
    "answer": "B",
    "explanation": "Fixed-length records allow each field's position to be computed directly; variable-length records need separators or offsets. Records are then packed into blocks, spanned or unspanned.",
    "notes": [
      "Separators or offset arrays are used.",
      null,
      "VARCHAR and optional fields produce variable-length records.",
      "Spanning is only required when a record is larger than a block."
    ]
  },
  {
    "id": "E9-Q44",
    "exam": 9,
    "no": 44,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "In extendible hashing the global depth is d = 3 and a bucket has local depth d′ = 1. How many directory entries point to this bucket?",
    "options": [
      "1 entry.",
      "8 entries.",
      "4 entries.",
      "2 entries."
    ],
    "answer": "C",
    "explanation": "The directory has 2<sup>d</sup> entries indexed by the first d bits of h(K). A bucket whose records share only d′ leading bits is referenced by every entry with those d′ bits: 2<sup>d − d′</sup> entries.",
    "notes": [
      "Only buckets with d′ = d are referenced by a single entry.",
      "8 is the total size of the directory (2<sup>3</sup>).",
      null,
      "That would be the case for d′ = 2."
    ]
  },
  {
    "id": "E9-Q45",
    "exam": 9,
    "no": 45,
    "chapter": "6",
    "lo": "L.O.1.2",
    "question": "Which statement correctly contrasts SAN and NAS?",
    "options": [
      "NAS can only be used by Windows servers.",
      "SSDs are slower than magnetic disks for random access because of seek time.",
      "SAN gives block-level access over a dedicated network; NAS gives file-level access over the LAN.",
      "A SAN gives file-level access over Ethernet, and a NAS gives block-level access over Fibre Channel."
    ],
    "answer": "C",
    "explanation": "SAN: block-level, dedicated network, highest performance for DBMSs. NAS: file-level sharing over the LAN, easy to administer. SSD: flash memory with very fast random access.",
    "notes": [
      "NAS supports NFS (Unix/Linux) as well as SMB/CIFS (Windows).",
      "SSDs have no moving parts and no seek time.",
      null,
      "The two are swapped."
    ]
  },
  {
    "id": "E9-Q46",
    "exam": 9,
    "no": 46,
    "chapter": "7",
    "lo": "L.O.3.3",
    "question": "A multilevel relation has the schema R(A1, C1, A2, C2, …, An, Cn, TC). What does TC mean?",
    "options": [
      "The number of classified attributes in the tuple.",
      "The class of the whole tuple: the highest attribute classification in it.",
      "The classification of the apparent key.",
      "The lowest classification among the attributes of the tuple."
    ],
    "answer": "B",
    "explanation": "Each attribute value Ai has its own class Ci; the tuple classification TC = max(C1, …, Cn). Filtering for a lower-level user lowers TC accordingly. [Question bank: Ch.7 Q.32]",
    "notes": [
      "TC is a security class, not a count.",
      null,
      "That is C1 (for the key attribute).",
      "It is the maximum."
    ],
    "qb": "7-32"
  },
  {
    "id": "E9-Q47",
    "exam": 9,
    "no": 47,
    "chapter": "7",
    "lo": "L.O.3.3",
    "question": "In RBAC, which commands manage roles, and how are privileges given to roles?",
    "options": [
      "CREATE ROLE / DROP ROLE, then GRANT/REVOKE privileges to roles.",
      "CREATE SCHEMA; privileges are assigned with views.",
      "CREATE LABEL / DROP LABEL; privileges are assigned with security labels.",
      "CREATE USER / DROP USER; privileges are assigned with ALTER."
    ],
    "answer": "A",
    "explanation": "Roles are created and destroyed with CREATE ROLE and DESTROY/DROP ROLE; the DAC commands GRANT and REVOKE then assign privileges to roles and roles to users. [Question bank: Ch.7 Q.42]",
    "notes": [
      null,
      "Schemas and views do not manage roles.",
      "Labels belong to MAC.",
      "Those manage accounts, not roles."
    ],
    "qb": "7-42"
  },
  {
    "id": "E9-Q48",
    "exam": 9,
    "no": 48,
    "chapter": "7",
    "lo": "L.O.3.3",
    "question": "Why is RBAC considered very suitable for large web-based applications?",
    "options": [
      "It suits large enterprises' security needs, which DAC and MAC alone cannot meet.",
      "RBAC does not need to store any user information.",
      "RBAC makes user authentication unnecessary.",
      "RBAC automatically encrypts all traffic between web clients and the server."
    ],
    "answer": "A",
    "explanation": "Managing privileges per role (job function) scales to many users and changing staff, supports separation of duties and role hierarchies, and fits enterprise and web applications better than per-user DAC or rigid MAC. [Question bank: Ch.7 Q.45]",
    "notes": [
      null,
      "Users and their role assignments are stored.",
      "Users must still be authenticated.",
      "Encryption is a separate countermeasure."
    ],
    "qb": "7-45"
  },
  {
    "id": "E9-Q49",
    "exam": 9,
    "no": 49,
    "chapter": "7",
    "lo": "L.O.3.3",
    "question": "What characterises AES (Rijndael)?",
    "options": [
      "It has a fixed 64-bit block and a 56-bit key.",
      "It is an asymmetric algorithm that replaces RSA.",
      "It is used only for digital signatures, not for encrypting data.",
      "A block cipher with 128-, 192- or 256-bit block and key sizes."
    ],
    "answer": "D",
    "explanation": "AES was chosen by NIST to replace DES; Rijndael was designed by two Belgian cryptographers, Daemen and Rijmen. [Question bank: Ch.7 Q.52]",
    "notes": [
      "Those are DES parameters.",
      "AES is symmetric.",
      "AES encrypts data.",
      null
    ],
    "qb": "7-52"
  },
  {
    "id": "E9-Q50",
    "exam": 9,
    "no": 50,
    "chapter": "7",
    "lo": "L.O.3.3",
    "question": "What is the role of a Certificate Authority (CA) in a public key infrastructure?",
    "options": [
      "It keeps a copy of the private keys of all users for recovery.",
      "It replaces the DBA in granting privileges.",
      "It encrypts all data exchanged between Alice and Bob.",
      "A trusted third party that issues and signs certificates binding keys to owners."
    ],
    "answer": "D",
    "explanation": "The CA signs each certificate with its private key; anyone holding the CA's public key can check that a certificate (and hence the public key inside it) is genuine. [Question bank: Ch.7 Q.59]",
    "notes": [
      "Private keys stay with their owners.",
      "Authorisation is unrelated to the CA.",
      "The parties encrypt their own data.",
      null
    ],
    "qb": "7-59"
  },
  {
    "id": "E9-Q51",
    "exam": 9,
    "no": 51,
    "chapter": "7",
    "lo": "L.O.3.3",
    "question": "Why are digital certificates needed in practice?",
    "options": [
      "Because certificates reduce the size of the ciphertext.",
      "Because asymmetric algorithms are not strong enough.",
      "Because the law requires every message to carry a digital certificate.",
      "Public keys usually cannot be exchanged by hand, so received keys must be verifiable."
    ],
    "answer": "D",
    "explanation": "Without certificates, an attacker could publish his own public key under Bob's name (man-in-the-middle). A certificate signed by a trusted CA proves that the key belongs to Bob. [Question bank: Ch.7 Q.60]",
    "notes": [
      "They do not affect ciphertext size.",
      "Certificates do not strengthen algorithms.",
      "There is no such universal law.",
      null
    ],
    "qb": "7-60"
  },
  {
    "id": "E9-Q52",
    "exam": 9,
    "no": 52,
    "chapter": "7",
    "lo": "L.O.3.3",
    "question": "An attacker cannot read the payroll table but manages to make the database server unreachable for a whole day. Which goal of the CIA triad is violated?",
    "options": [
      "Integrity.",
      "Availability.",
      "Non-repudiation.",
      "Confidentiality."
    ],
    "answer": "B",
    "explanation": "Confidentiality: protection against unauthorized disclosure. Integrity: protection against improper modification. Availability: authorized users can access data when needed – a denial-of-service attack violates it.",
    "notes": [
      "No data was modified.",
      null,
      "That is a property of digital signatures, not part of the CIA triad.",
      "No data was disclosed."
    ]
  },
  {
    "id": "E9-Q53",
    "exam": 9,
    "no": 53,
    "chapter": "7",
    "lo": "L.O.3.3",
    "question": "Salaries were modified suspiciously. How can the DBA find out which account changed which data, and when?",
    "options": [
      "Apply inference control to the salary column.",
      "Restore yesterday's backup, which shows who made each change.",
      "Enable polyinstantiation so that each user sees a different version of the salaries.",
      "Audit the system log (audit trail)."
    ],
    "answer": "D",
    "explanation": "The system log is extended to record the account and session of each operation. Examining it is a database audit; the log used for this purpose is called the audit trail.",
    "notes": [
      "Inference control limits statistical queries.",
      "A backup contains data, not who changed it.",
      "Polyinstantiation is a MAC mechanism, not an investigation tool.",
      null
    ]
  }
]

export default dbMockExams
