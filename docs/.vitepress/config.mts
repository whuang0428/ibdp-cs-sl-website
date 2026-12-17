import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'

export default withMermaid(defineConfig({
  title: 'IBDP CS SL',
  description: 'Static learning portal for IBDP Computer Science SL',

  // GitHub Pages repo name:
  // https://<username>.github.io/ibdp-cs-sl-website/
  base: '/ibdp-cs-sl-website/',

  cleanUrls: true,
  lastUpdated: true,

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/ibdp-cs-sl-website/favicon.svg' }]
  ],

  mermaid: {
    securityLevel: 'strict'
  },

  mermaidPlugin: {
    class: 'mermaid ibdp-mermaid'
  },

  themeConfig: {
    siteTitle: 'IBDP CS SL',

    nav: [
      { text: 'Home', link: '/' },
      {
        text: 'Study',
        items: [
          { text: 'Course Overview', link: '/course-overview/' },
          { text: 'SL Syllabus Checklist', link: '/course-overview/syllabus-checklist' },
          { text: 'Roadmap', link: '/roadmap' },
          { text: 'First Java Program', link: '/b2-programming/java-start' },
          { text: 'Interactive Demos', link: '/interactive-demos/' }
        ]
      },
      {
        text: 'Theme A',
        items: [
          { text: 'A1 Computer Fundamentals', link: '/a1-computer-fundamentals/' },
          { text: 'A2 Networks', link: '/a2-networks/' },
          { text: 'A3 Databases', link: '/a3-databases/' },
          { text: 'A4 Machine Learning', link: '/a4-machine-learning/' }
        ]
      },
      {
        text: 'Theme B',
        items: [
          { text: 'B1 Computational Thinking', link: '/b1-computational-thinking/' },
          { text: 'B2 Programming', link: '/b2-programming/' },
          { text: 'B3 OOP', link: '/b3-oop/' }
        ]
      },
      {
        text: 'Enrichment',
        items: [
          { text: 'HL Extension', link: '/extension-hl-programming/' },
          { text: 'Extension: Software Engineering', link: '/extension-software-engineering/' }
        ]
      },
      {
        text: 'Assessment',
        items: [
          { text: 'Assessment Overview', link: '/assessment/' },
          { text: 'Exam Practice', link: '/exam-practice/' },
          { text: 'IA Support', link: '/ia-support/' },
          { text: 'Glossary', link: '/glossary/' }
        ]
      }
    ],

    sidebar: [
      {
        text: 'Start',
        collapsed: false,
        items: [
          { text: 'Start Here', link: '/' },
          { text: 'Course Overview', link: '/course-overview/' },
          { text: 'SL Syllabus Checklist', link: '/course-overview/syllabus-checklist' },
          { text: 'Course Roadmap', link: '/roadmap' },
          { text: 'First Java Program', link: '/b2-programming/java-start' }
        ]
      },

      {
        text: 'B1 Computational Thinking',
        collapsed: true,
        items: [
          { text: 'B1 Overview', link: '/b1-computational-thinking/' },
          { text: 'Problem Specification', link: '/b1-computational-thinking/problem-specification' },
          { text: 'Decomposition', link: '/b1-computational-thinking/decomposition' },
          { text: 'Abstraction', link: '/b1-computational-thinking/abstraction' },
          { text: 'Algorithms', link: '/b1-computational-thinking/algorithms' },
          { text: 'Flowcharts', link: '/b1-computational-thinking/flowcharts' },
          { text: 'Trace Tables', link: '/b1-computational-thinking/trace-tables' }
        ]
      },

      {
        text: 'B2 Programming',
        collapsed: true,
        items: [
          { text: 'B2 Overview', link: '/b2-programming/' },
          { text: 'Programming Basics', link: '/b2-programming/programming-basics' },
          { text: 'Variables', link: '/b2-programming/variables' },
          { text: 'Data Types', link: '/b2-programming/data-types' },
          { text: 'Input and Output', link: '/b2-programming/input-output' },
          { text: 'Selection', link: '/b2-programming/selection' },
          { text: 'Loops', link: '/b2-programming/loops' },
          { text: 'Strings, Functions and Scope', link: '/b2-programming/strings-functions' },
          { text: 'Arrays', link: '/b2-programming/arrays' },
          { text: 'Two-dimensional Arrays', link: '/b2-programming/two-dimensional-arrays' },
          { text: 'Dynamic Lists', link: '/b2-programming/dynamic-lists' },
          { text: 'Stacks and Queues: Core Operations', link: '/b2-programming/stacks-queues' },
          { text: 'Algorithm Efficiency', link: '/b2-programming/algorithm-efficiency' },
          { text: 'Searching', link: '/b2-programming/searching' },
          { text: 'Sorting', link: '/b2-programming/sorting' },
          { text: 'Testing and Debugging', link: '/b2-programming/testing-debugging' },
          { text: 'Exception Handling', link: '/b2-programming/exception-handling' },
          { text: 'File Processing', link: '/b2-programming/file-processing' }
        ]
      },

      {
        text: 'B3 Object-Oriented Programming',
        collapsed: true,
        items: [
          { text: 'B3 Overview', link: '/b3-oop/' },
          { text: 'Classes and Objects', link: '/b3-oop/classes-objects' },
          { text: 'Attributes and Methods', link: '/b3-oop/attributes-methods' },
          { text: 'Constructors', link: '/b3-oop/constructors' },
          { text: 'Encapsulation', link: '/b3-oop/encapsulation' },
          { text: 'Accessors and Mutators', link: '/b3-oop/accessors-mutators' },
          { text: 'UML Class Diagrams', link: '/b3-oop/uml-class-diagrams' },
          { text: 'Equipment Loan Project', link: '/b3-oop/equipment-project' }
        ]
      },

      {
        text: 'A3 Databases',
        collapsed: true,
        items: [
          { text: 'A3 Overview', link: '/a3-databases/' },
          { text: 'Database Fundamentals', link: '/a3-databases/database-fundamentals' },
          { text: 'Tables, Records and Fields', link: '/a3-databases/tables-records-fields' },
          { text: 'Primary and Foreign Keys', link: '/a3-databases/primary-foreign-keys' },
          { text: 'Relationships', link: '/a3-databases/relationships' },
          { text: 'ERD Basics', link: '/a3-databases/erd-basics' },
          { text: 'Normalization', link: '/a3-databases/normalization' },
          { text: 'SQL SELECT', link: '/a3-databases/sql-select' },
          { text: 'SQL Conditions and Sorting', link: '/a3-databases/sql-conditions-sorting' },
          { text: 'Relational SQL Operations', link: '/a3-databases/sql-relational-operations' },
          { text: 'Database Security and Privacy', link: '/a3-databases/database-security-privacy' }
        ]
      },

      {
        text: 'A1 Computer Fundamentals',
        collapsed: true,
        items: [
          { text: 'A1 Overview', link: '/a1-computer-fundamentals/' },
          { text: 'Computer Hardware', link: '/a1-computer-fundamentals/computer-hardware' },
          { text: 'CPU Components', link: '/a1-computer-fundamentals/cpu-components' },
          { text: 'Primary Memory', link: '/a1-computer-fundamentals/primary-memory' },
          { text: 'Fetch-Decode-Execute Cycle', link: '/a1-computer-fundamentals/fetch-decode-execute' },
          { text: 'Secondary Storage', link: '/a1-computer-fundamentals/secondary-storage' },
          { text: 'Compression', link: '/a1-computer-fundamentals/compression' },
          { text: 'Cloud Computing', link: '/a1-computer-fundamentals/cloud-computing' },
          { text: 'Data Representation', link: '/a1-computer-fundamentals/data-representation' },
          { text: 'Logic Gates', link: '/a1-computer-fundamentals/logic-gates' },
          { text: 'Operating Systems', link: '/a1-computer-fundamentals/operating-systems' }
        ]
      },

      {
        text: 'A2 Networks',
        collapsed: true,
        items: [
          { text: 'A2 Overview', link: '/a2-networks/' },
          { text: 'Network Fundamentals', link: '/a2-networks/network-fundamentals' },
          { text: 'LAN and WAN', link: '/a2-networks/lan-wan' },
          { text: 'Network Devices', link: '/a2-networks/network-devices' },
          { text: 'Network Architecture and Addressing', link: '/a2-networks/network-architecture-addressing' },
          { text: 'Wired and Wireless Transmission', link: '/a2-networks/wired-wireless-transmission' },
          { text: 'Packet Switching', link: '/a2-networks/packet-switching' },
          { text: 'Client-Server and Peer-to-Peer', link: '/a2-networks/client-server-peer-to-peer' },
          { text: 'Network Security', link: '/a2-networks/network-security' },
          { text: 'Encryption, VPN and NAT', link: '/a2-networks/encryption-vpn-nat' }
        ]
      },

      {
        text: 'A4 Machine Learning',
        collapsed: true,
        items: [
          { text: 'A4 Overview', link: '/a4-machine-learning/' },
          { text: 'Machine Learning Fundamentals', link: '/a4-machine-learning/ml-fundamentals' },
          { text: 'ML Hardware and Deployment', link: '/a4-machine-learning/ml-hardware-deployment' },
          { text: 'Bias, Ethics and Privacy', link: '/a4-machine-learning/bias-ethics-privacy' },
          { text: 'ML Applications and Limitations', link: '/a4-machine-learning/ml-applications-limitations' }
        ]
      },

      {
        text: 'Exam Practice',
        collapsed: true,
        items: [
          { text: 'Assessment Overview', link: '/assessment/' },
          { text: 'Overview', link: '/exam-practice/' },
          { text: 'Paper 1 Overview', link: '/exam-practice/paper-1-overview' },
          { text: 'Paper 1 Case Study Skills', link: '/exam-practice/case-study-answering-skills' },
          { text: 'Paper 1 Timed Practice 2', link: '/exam-practice/paper-1-timed-practice' },
          { text: 'Paper 2 Theme B Skills', link: '/exam-practice/paper-2-theme-b-skills' },
          { text: 'Paper 2 Integrated Practice', link: '/exam-practice/paper-2-integrated-practice' },
          { text: 'Paper 2 Timed Practice 2', link: '/exam-practice/paper-2-timed-practice' },
          { text: 'Command Terms', link: '/exam-practice/command-terms' },
          { text: 'Mark Scheme Skills', link: '/exam-practice/mark-scheme-skills' },
          { text: 'B1 Practice', link: '/exam-practice/b1-practice' },
          { text: 'B2 and B3 Practice', link: '/exam-practice/b2-b3-practice' },
          { text: 'A1 and A2 Practice', link: '/exam-practice/a1-a2-practice' },
          { text: 'A3 and A4 Practice', link: '/exam-practice/a3-a4-practice' },
          { text: 'Mini Mock Exam Bank', link: '/exam-practice/mini-mock-exam-bank' }
        ]
      },

      {
        text: 'IA Support',
        collapsed: true,
        items: [
          { text: 'Overview', link: '/ia-support/' },
          { text: 'Computational Solution Overview', link: '/ia-support/computational-solution-overview' },
          { text: 'Choosing a Suitable Problem', link: '/ia-support/choosing-a-suitable-problem' },
          { text: 'Criterion A: Problem Specification', link: '/ia-support/criterion-a-problem-specification' },
          { text: 'Criterion B: Planning', link: '/ia-support/criterion-b-planning' },
          { text: 'Criterion C: System Overview', link: '/ia-support/criterion-c-system-overview' },
          { text: 'Criterion D: Development', link: '/ia-support/criterion-d-development' },
          { text: 'Criterion E: Evaluation', link: '/ia-support/criterion-e-evaluation' },
          { text: 'Worked Evidence Example', link: '/ia-support/worked-evidence-example' },
          { text: 'Ethics and Academic Integrity', link: '/ia-support/ethics-and-academic-integrity' },
          { text: 'Submission Checklist', link: '/ia-support/submission-checklist' }
        ]
      },

      {
        text: 'Glossary',
        collapsed: true,
        items: [
          { text: 'Overview', link: '/glossary/' },
          { text: 'Core Vocabulary CN-EN', link: '/glossary/core-vocabulary-cn-en' },
          { text: 'Pseudocode and Java Cheatsheet', link: '/glossary/pseudocode-java-cheatsheet' },
          { text: 'Command Terms', link: '/glossary/command-terms' }
        ]
      },

      {
        text: 'Interactive Demos',
        collapsed: true,
        items: [
          { text: 'Overview', link: '/interactive-demos/' },
          { text: 'Packet Switching', link: '/interactive-demos/packet-switching' },
          { text: 'DNS Lookup and Web Request', link: '/interactive-demos/dns-web-request' },
          { text: 'Firewall Rule Simulator', link: '/interactive-demos/firewall-rule-simulator' },
          { text: 'SQL SELECT Visualizer', link: '/interactive-demos/sql-select-visualizer' },
          { text: 'Normalization Demo', link: '/interactive-demos/normalization-demo' },
          { text: 'SQL JOIN Visualizer', link: '/interactive-demos/sql-join-visualizer' },
          { text: 'Confusion Matrix (HL)', link: '/interactive-demos/confusion-matrix-visualizer' },
          { text: 'Overfitting vs Underfitting (HL)', link: '/interactive-demos/overfitting-underfitting-visualizer' },
          { text: 'Bias in Training Data', link: '/interactive-demos/bias-training-data-simulator' },
          { text: 'k-Nearest Neighbour (HL)', link: '/interactive-demos/knn-classifier-demo' },
          { text: 'Trace Table Simulator', link: '/interactive-demos/trace-table-simulator' },
          { text: 'Flowchart Execution Demo', link: '/interactive-demos/flowchart-execution-demo' },
          { text: 'Linear Search Visualizer', link: '/interactive-demos/linear-search-visualizer' },
          { text: 'Binary Search Visualizer', link: '/interactive-demos/binary-search-visualizer' },
          { text: 'Bubble Sort Visualizer', link: '/interactive-demos/bubble-sort-visualizer' },
          { text: 'Selection Sort Visualizer', link: '/interactive-demos/selection-sort-visualizer' },
          { text: 'Insertion Sort (Optional)', link: '/interactive-demos/insertion-sort-visualizer' },
          { text: 'Find Maximum / Minimum', link: '/interactive-demos/find-max-min-visualizer' },
          { text: 'Count / Sum / Average', link: '/interactive-demos/count-sum-average-visualizer' },
          { text: 'OOP Object Interaction Demo', link: '/interactive-demos/oop-object-interaction-demo' },
          { text: 'Encapsulation Demo', link: '/interactive-demos/encapsulation-demo' },
          { text: 'Inheritance (HL implementation)', link: '/interactive-demos/inheritance-demo' },
          { text: 'Object Reference Demo', link: '/interactive-demos/object-reference-demo' }
        ]
      },

      {
        text: 'Theme A · Further Study',
        collapsed: true,
        items: [
          { text: 'Control Systems (HL)', link: '/a1-computer-fundamentals/control-systems' },
          { text: 'TCP/IP Model (HL detail)', link: '/a2-networks/tcp-ip-model' },
          { text: 'DNS and Web Access', link: '/a2-networks/dns-web-access' },
          { text: 'Transactions and Recovery (HL)', link: '/a3-databases/transactions-recovery' },
          { text: 'Data, Features and Labels', link: '/a4-machine-learning/data-features-labels' },
          { text: 'Supervised Learning', link: '/a4-machine-learning/supervised-learning' },
          { text: 'Unsupervised Learning', link: '/a4-machine-learning/unsupervised-learning' },
          { text: 'Training, Testing and Validation (Further study)', link: '/a4-machine-learning/training-testing-validation' },
          { text: 'Classification and Regression', link: '/a4-machine-learning/classification-regression' },
          { text: 'Model Evaluation (HL)', link: '/a4-machine-learning/model-evaluation' },
          { text: 'Overfitting and Underfitting (HL)', link: '/a4-machine-learning/overfitting-underfitting' }
        ]
      },

      {
        text: 'Extension: HL Programming',
        collapsed: true,
        items: [
          { text: 'Overview', link: '/extension-hl-programming/' },
          { text: 'Recursion', link: '/extension-hl-programming/recursion' },
          { text: 'Linked Lists', link: '/extension-hl-programming/linked-lists' },
          { text: 'Searching and Sorting Extension', link: '/extension-hl-programming/searching-sorting-extension' },
          { text: 'Multiple Classes', link: '/b3-oop/hl-multiple-classes' },
          { text: 'Inheritance and Polymorphism', link: '/extension-hl-programming/inheritance-polymorphism' },
        ]
      },

      {
        text: 'Extension: Software Engineering',
        collapsed: true,
        items: [
          { text: 'Overview', link: '/extension-software-engineering/' },
          { text: 'What is Software Engineering?', link: '/extension-software-engineering/what-is-software-engineering' },
          { text: 'Requirements and Features', link: '/extension-software-engineering/requirements-and-features' },
          { text: 'Project Structure', link: '/extension-software-engineering/project-structure' },
          { text: 'Modular Design', link: '/extension-software-engineering/modular-design' },
          { text: 'Data Storage', link: '/extension-software-engineering/data-storage' },
          { text: 'Validation and Error Handling', link: '/extension-software-engineering/validation-and-error-handling' },
          { text: 'Testing Workflow', link: '/extension-software-engineering/testing-workflow' },
          { text: 'Version Control', link: '/extension-software-engineering/version-control' },
          { text: 'Documentation and Maintainability', link: '/extension-software-engineering/documentation-and-maintainability' },
          { text: 'Mini IA Case Study', link: '/extension-software-engineering/mini-ia-case-study' }
        ]
      }
    ],

    outline: {
      label: 'On this page',
      level: [2, 3]
    },

    search: {
      provider: 'local',
      options: {
        miniSearch: {
          options: {
            // Keep syllabus codes such as B2.1.1 together in the index and queries.
            tokenize: (text) => text.match(/[AB][1-4]\.\d+\.\d+|[^\s\p{P}]+/giu) ?? []
          },
          searchOptions: {
            fuzzy: (term) => term.includes('.') ? false : 0.2
          }
        },
        _render(src, env, md) {
          // Only index visible lessons and questions. Keep small subheadings
          // in their parent section instead of listing each as a separate result.
          let depth = 0
          const visible = src.split('\n').filter((line) => {
            if (line.startsWith('<details>')) depth++
            if (line.startsWith('</details>')) {
              depth--
              return false
            }
            return depth === 0
          })
          const html = md.render(visible.join('\n').replace(/^#{4,6} (.+)$/gm, '$1'), env)
          return env.frontmatter?.search === false ? '' : html
        }
      }
    },

    docFooter: {
      prev: 'Previous page',
      next: 'Next page'
    },

    footer: {
      message: 'IBDP Computer Science SL Course Website',
      copyright: 'Created for IBDP Computer Science SL study and revision'
    }
  },

  markdown: {
    lineNumbers: true
  }
}))
