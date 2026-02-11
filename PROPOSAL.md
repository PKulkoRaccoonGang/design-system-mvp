# Technical Proposal: Design System

## 1. Executive Summary

This document proposes the creation of a shared design system to serve as the
single source of truth for user interface components across all frontend
properties within the organization. The system is built on the Web Components
standard, ensuring native browser compatibility and framework independence. It
delivers a curated set of composable, themeable UI primitives that can be
consumed by applications written in React, Vue, or plain HTML without requiring
framework-specific wrappers or adaptation layers.

The initial scope is deliberately narrow: a minimal viable component surface,
a token-driven theming architecture, and a production-grade build pipeline.
This constraint is intentional. The system is designed to scale incrementally
from a small, proven foundation rather than to attempt comprehensive coverage
from the outset.

## 2. Problem Statement

Frontend development across teams currently suffers from three structural
inefficiencies:

**Fragmented component ownership.** Multiple teams independently implement
the same foundational elements (buttons, form controls, feedback indicators).
Each implementation carries its own visual language, interaction model, and
accessibility posture. The result is a product surface that is inconsistent
in appearance, behavior, and quality.

**Framework coupling.** Components built for one framework cannot be reused
in another. When the organization adopts a new framework or maintains
applications across framework generations, components must be rewritten from
scratch. Engineering effort is spent on re-implementation rather than on
differentiated product work.

**Design-engineering drift.** Without a shared, versioned artifact that
encodes design decisions as code, the gap between design intent and shipped
interface widens over time. Design specifications exist as static documents
that degrade in accuracy with each release cycle. There is no programmatic
enforcement of spacing, color, typography, or interaction standards.

These problems compound. Fragmentation increases maintenance burden.
Framework coupling limits architectural flexibility. Design drift erodes
brand coherence and user trust.

## 3. Business Motivation

A shared design system addresses these problems by converting recurring
cost into reusable infrastructure.

**Reduced duplication.** Teams stop rebuilding the same primitives.
Engineering hours shift from re-implementation of commodity UI to delivery
of product-specific features. The marginal cost of adding a new application
or surface area decreases as the component library matures.

**Accelerated delivery.** New projects start from a functional baseline
rather than from zero. Prototyping, iteration, and production shipping all
move faster when foundational components are available, tested, and
documented.

**Consistent user experience.** A single component library enforces visual
and behavioral consistency across products. Users encounter the same
interaction patterns regardless of which application or team built the
interface. This consistency reduces cognitive load and builds familiarity.

**Framework independence.** By targeting the Web Components standard, the
system decouples component authoring from component consumption. Applications
choose their framework based on product requirements, not based on which
framework the component library supports. This protects the organization's
investment against framework migration cycles.

**Measurable quality baseline.** Accessibility, interaction states, keyboard
navigation, and responsive behavior are implemented once at the system level
and inherited by every consumer. Quality improvements propagate across all
products through a single version update.

## 4. Long-Term Vision

The design system is not a static library. It is organizational
infrastructure that evolves alongside the products it supports.

**Phase 1 -- Foundation.** Establish the core architecture: token system,
build pipeline, component model, and distribution mechanism. Deliver a
small set of primitive components sufficient to validate the approach in
production. Confirm framework interoperability across React, Vue, and
native HTML.

**Phase 2 -- Expansion.** Grow the component surface based on measured
demand. Introduce composite components (forms, dialogs, navigation) built
from Phase 1 primitives. Formalize contribution guidelines so that teams
outside the core maintainers can propose and submit components through a
governed process.

**Phase 3 -- Ecosystem integration.** Extend the system into adjacent
concerns: design tooling integration (Figma token synchronization),
automated visual regression testing, usage analytics across consuming
applications, and documentation generation from component source. These
capabilities transform the system from a code library into a design
operations platform.

**Phase 4 -- Governance at scale.** As adoption grows, introduce formal
versioning policy, deprecation workflows, and cross-team review processes.
The system becomes a shared contract between design and engineering,
maintained through collaboration rather than mandate.

At maturity, the design system serves as the connective layer between
design intent and production interface. It reduces the distance between
what is designed and what is shipped, and it does so in a way that scales
with the organization rather than against it.

## 5. MVP Goals

The following capabilities define what the MVP must deliver. Each item is
a requirement, not an aspiration. If any item is missing, the MVP is
incomplete.

**G-1. Two production-grade components: Button and Alert.** These are the
minimum surface needed to validate the full authoring-to-consumption
pipeline. Button covers user-initiated actions with variant, size, and
disabled semantics. Alert covers system-initiated feedback with variant,
dismissal, and event communication. Together they exercise slots, properties,
reflected attributes, custom events, CSS encapsulation, and animation.

**G-2. Framework-agnostic consumption.** Both components must work in React
18+, Vue 3+, and native HTML without framework-specific wrappers, adapter
packages, or build-time plugins. A consumer installs one package and imports
components with standard ES module syntax. Vue requires a single compiler
option (`isCustomElement`); React requires no configuration at all.

**G-3. Token-driven theming via CSS custom properties.** All visual
decisions (color, spacing, radius, typography, transitions) are expressed
as CSS custom properties defined on `:root`. Components consume tokens with
hardcoded fallbacks so they render correctly even if the token stylesheet is
not loaded. Consumers override any subset of tokens on `:root` or on a
scoped container to apply a custom theme without modifying component source.

**G-4. Per-component entry points with tree-shaking support.** Each
component is a separate ES module entry in the package exports map. A
consumer who imports only `my-ui/button.js` pays zero cost for Alert.
The package declares `sideEffects: false` (except CSS) so bundlers can
safely eliminate unused modules.

**G-5. TypeScript declarations with source-linked navigation.** Every
exported component ships `.d.ts` files with declaration maps. Consumers
get full autocompletion, type checking, and "Go to Definition" resolves to
the original TypeScript source, not the declaration file.

**G-6. Unminified ES module output with sourcemaps.** The library ships
readable code. Minification is the consumer's responsibility. Sourcemaps
link built output to original source for debugging. This is the correct
convention for libraries distributed via npm.

**G-7. Single-package architecture.** The system ships as one npm package
with no workspaces, no monorepo tooling, and no internal dependency graph.
This eliminates coordination overhead that is unjustified at the current
component count.

## 6. MVP Non-Goals

The following items are intentionally excluded from the MVP. Each exclusion
is a deliberate decision, not an oversight. Including any of these would
expand scope without validating the core hypothesis that a Lit-based Web
Component library can serve as shared infrastructure across frameworks.

**NG-1. No test suite.** Unit tests, integration tests, and visual
regression tests are not included. The MVP validates architecture and
interoperability, not long-term maintenance workflows. Testing
infrastructure will be introduced before the first non-MVP consumer adopts
the system.

**NG-2. No documentation site.** There is no Storybook, no static
documentation generator, and no hosted component catalog. The README and
inline code comments are sufficient for the MVP audience (the authoring
team). A documentation site becomes necessary when external teams begin
consuming the library.

**NG-3. No CI/CD pipeline.** There is no automated build, no publish
workflow, and no PR validation. Builds are run locally. Distribution is
manual. Automation is introduced when the release cadence justifies it.

**NG-4. No server-side rendering.** Components are client-rendered only.
Lit provides SSR capabilities through `@lit-labs/ssr`, but SSR support
adds complexity to both the library and consumer build pipelines. It is
excluded until a consuming application demonstrates a concrete SSR
requirement.

**NG-5. No linting or formatting configuration.** The repository does not
include ESLint, Prettier, Stylelint, or any code style enforcement tooling.
For a two-component codebase maintained by a single team, manual consistency
is sufficient. Linting is introduced when the contributor base grows.

**NG-6. No icon system.** Components do not accept icon slots, icon
properties, or ship an icon sprite. Icon support requires decisions about
format (SVG sprite, individual imports, icon font), registration mechanism,
and tree-shaking strategy. These decisions are deferred.

**NG-7. No form participation.** Button supports `type="submit"` as an
HTML attribute but does not implement the `ElementInternals` API for native
form association. Full form participation (validation, form data, disabled
fieldset inheritance) is a Phase 2 concern.

**NG-8. No loading or skeleton states.** Components do not expose a loading
property, spinner slot, or skeleton placeholder. These patterns require
design decisions about animation, layout stability, and content shifting
that are outside MVP scope.

## 7. Explicitly Postponed

The following items are planned for future phases. They are not excluded
permanently; they are sequenced after the MVP based on dependency order and
expected demand.

**P-1. Additional components.** Input, Select, Dialog, Tooltip, and
navigation primitives. Sequenced by measured consumer demand, not by
perceived importance. Each new component must follow the patterns
established by Button and Alert.

**P-2. Monorepo migration.** When the component count exceeds what a single
package can ergonomically maintain (estimated threshold: 10-15 components),
the repository migrates to a workspaces structure. The package exports map
is preserved so consumers experience no breaking change.

**P-3. Framework-specific wrapper packages.** Thin wrapper packages for
React and Vue that provide idiomatic event handling and typed props. Web
Components work natively in both frameworks today, but wrappers improve
developer experience for custom events in React 18 and provide stronger
type inference in Vue templates.

**P-4. Design token build pipeline.** Replace the hand-authored
`tokens.css` with a token source file (JSON or YAML) processed by
Style Dictionary or a similar tool. This enables multi-format output
(CSS, SCSS, JS, iOS, Android) from a single source of truth and supports
Figma token synchronization.

**P-5. Visual regression testing.** Automated screenshot comparison for
every component state across browsers. Requires a hosted CI environment
and a baseline image repository. Introduced alongside the CI/CD pipeline.

**P-6. Accessibility audit and ARIA patterns.** The MVP includes basic
semantics (`role="alert"`, `aria-label` on close buttons, `:focus-visible`
rings). A comprehensive accessibility pass, including screen reader testing,
WCAG 2.1 AA compliance verification, and ARIA authoring practices review,
is scheduled for the first post-MVP release.

**P-7. Contribution governance.** Formal RFC process, component proposal
template, review criteria, and acceptance workflow. Unnecessary while the
authoring team is the only contributor. Required before opening the system
to external teams.

## 8. Proposed Architecture

### 8.1 System Overview

The design system is organized as a layered stack. Each layer has a single
responsibility, a defined public interface, and an explicit dependency
direction. Dependencies flow strictly downward: upper layers consume lower
layers, never the reverse. No layer has knowledge of the layers above it.

```
┌─────────────────────────────────────────────────────────┐
│                  Consumer Applications                   │
│              (React, Vue, plain HTML apps)               │
├─────────────────────────────────────────────────────────┤
│              Framework Integration Layer                 │
│         (native Web Component interop boundary)          │
├─────────────────────────────────────────────────────────┤
│                 Individual Components                    │
│               (ui-button, ui-alert, ...)                 │
├─────────────────────────────────────────────────────────┤
│                   Base Component                         │
│             (LitElement class foundation)                │
├─────────────────────────────────────────────────────────┤
│                    Design Tokens                         │
│               (CSS custom properties)                    │
└─────────────────────────────────────────────────────────┘
```

The boundary between the Framework Integration Layer and Consumer
Applications is the npm package interface: the `exports` map, the
TypeScript declarations, and the custom element registry. Everything
below that boundary is the design system's internal concern. Everything
above it is the consumer's.

### 8.2 Layer 1 — Design Tokens

The token layer is the foundation of the visual system. It encodes every
design decision as a named CSS custom property and defines no behavior,
no markup, and no component logic.

**Responsibility.** Provide a single, overridable set of named values for
color, spacing, border radius, typography scale, transition duration, and
focus treatment.

**Interface.** A standalone CSS file that declares properties on `:root`.
Consumers load this file once, before or alongside component scripts.
The file has no dependencies and no side effects beyond property
declaration.

**Boundary rule.** Tokens are consumed by components but never generated
by them. A component reads `--my-color-primary-500`; it never writes to
it. This ensures that the token layer remains the single authority for
visual values and that token overrides propagate predictably.

**Theming mechanism.** Because CSS custom properties participate in the
cascade, consumers override tokens at any level of the DOM tree. An
override on `:root` applies globally. An override on a container element
applies to all components within that subtree. No JavaScript, no theme
provider component, and no build-time configuration is required.

**Fallback contract.** Every `var()` reference in component CSS includes
a hardcoded fallback value. This guarantees that components render
correctly even if the token stylesheet is not loaded. The fallback values
match the default token values, so the visual result is identical in
either case. The fallbacks exist strictly as a resilience mechanism, not
as an alternative theming path.

**Scalability.** The token file is hand-authored in the MVP. When the
system requires multi-platform output (CSS, SCSS, JavaScript objects,
iOS, Android), the source of truth migrates to a structured format (JSON
or YAML) processed by a token build tool. The CSS output remains the same;
only the authoring workflow changes. This migration is transparent to
consumers.

### 8.3 Layer 2 — Base Component

The base component layer provides the class foundation that all individual
components extend. In the MVP, this layer is LitElement itself — no custom
base class is introduced.

**Responsibility.** Provide Shadow DOM encapsulation, reactive property
declarations, declarative template rendering, and scoped CSS application.
These capabilities are inherited by every component uniformly.

**Interface.** The standard LitElement lifecycle: `render()`, reactive
`@property` declarations, `static styles`, and the `connectedCallback` /
`disconnectedCallback` hooks.

**Boundary rule.** The base layer defines *how* components are built. It
does not define *what* any specific component does. It provides no visual
output, no default markup, and no design opinion.

**Why no custom base class in the MVP.** Introducing an intermediate base
class (e.g., `UiBaseElement extends LitElement`) is premature when there
are two components and no shared runtime behavior between them. A custom
base class becomes justified when multiple components need shared
functionality: common event dispatch utilities, shared ARIA management,
global configuration access, or coordinated lifecycle hooks. At that
point, the base class is introduced as a non-breaking addition. Components
that extend it gain the shared behavior; components that do not are
unaffected.

**Scalability.** The transition from "LitElement is the base" to "a custom
base class is the base" is a single-line change per component (the
`extends` clause). No consumer-facing API changes. No markup changes.
No token changes. The insertion point for a custom base class is designed
into the architecture even though the class itself does not yet exist.

### 8.4 Layer 3 — Individual Components

The individual component layer contains the concrete, consumer-facing
custom elements. Each component is a self-contained module that owns its
markup, styles, properties, events, and element registration.

**Responsibility.** Implement the public API, visual presentation, and
interaction behavior for a single UI primitive. Each component translates
a set of declared properties into a Shadow DOM template styled by token-
referencing CSS.

**Interface.** Each component exposes:
- **Properties** reflected as HTML attributes (variant, size, disabled,
  etc.), settable via markup or JavaScript.
- **Slots** for content projection (default slot for primary content,
  named slots where applicable).
- **Custom events** dispatched with `bubbles: true` and `composed: true`
  so they cross the shadow boundary and are observable by any ancestor.
- **CSS parts** (`part` attribute) exposing internal elements for
  consumer-side style overrides when token-level theming is insufficient.
- **Custom element registration** as a side effect of module import.
  Importing the module registers the tag; no explicit registration call
  is required by the consumer.

**Boundary rules.**
- Components depend downward on the token layer (via `var()` references)
  and on the base layer (via class extension). They never depend laterally
  on other components. Button does not import Alert. Alert does not import
  Button. This ensures that each entry point is independently tree-
  shakeable.
- Components do not import the token CSS file. They reference token
  properties by name and provide fallbacks. The decision of whether and
  how to load the token file belongs to the consumer.
- Components do not contain framework-specific logic. They do not detect
  which framework is rendering them. They do not adjust behavior for React
  vs. Vue vs. plain HTML.

**Module structure.** Each component is a single TypeScript file that
serves as both the implementation and the package entry point. The file
exports the component class (for type use by consumers) and the type
aliases for its property unions. The barrel `index.ts` re-exports all
components for convenience but is not the primary import path.

**Scalability.** New components are added by creating a new file, extending
the base, and registering three integration points: the Vite entry map,
the `package.json` exports map, and the barrel re-export. No existing
component is modified. No shared configuration file grows. The marginal
cost of adding a component is constant regardless of how many components
already exist.

### 8.5 Layer 4 — Framework Integration Layer

The framework integration layer is not a code layer within the library.
It is the interoperability boundary defined by the Web Components standard
itself. The library provides custom elements; frameworks consume them
through their native DOM integration.

**Responsibility.** Ensure that custom elements behave correctly when
rendered, updated, and destroyed by each target framework's rendering
engine.

**How it works in each framework:**

*Native HTML.* Custom elements are first-class DOM citizens. Attributes
set in markup are reflected to properties. Event listeners attach via
`addEventListener`. No integration layer is needed; the browser is the
integration layer.

*Vue 3.* Vue's template compiler must be told which tags are custom
elements (via `isCustomElement`) so it does not attempt component
resolution. Once configured, Vue binds attributes, passes properties
through its DOM binding heuristic, and attaches event listeners via `v-on`
(`@`). Custom events dispatched with `composed: true` are received
by Vue's event system without modification.

*React 18+.* React renders custom elements as DOM nodes. String and
boolean attributes work through React's standard attribute handling.
Custom events require `addEventListener` via a ref because React 18
does not natively forward event handler props to custom elements. React
19+ resolves this limitation; custom event props work natively.

**Boundary rule.** The library does not ship framework-specific code.
The integration surface is the DOM API: `setAttribute`, `property`
assignment, `addEventListener`, `removeEventListener`. Every framework
ultimately calls these methods. The library is tested against these
methods, not against framework internals.

**Scalability.** If consumer demand justifies it, optional framework
wrapper packages can be published alongside the core library. These
wrappers are thin: they import the core component, wrap it in a
framework-idiomatic API (React component with typed props and event
callbacks, Vue component with `defineCustomElement` interop), and
re-export it. The core library does not change. Wrappers are additive,
not required.

### 8.6 Dependency Flow

The complete dependency graph flows in one direction:

```
Consumer App
  └── depends on ── Framework Integration (DOM standard)
        └── depends on ── Individual Components (ui-button, ui-alert)
              ├── depends on ── Base Component (LitElement)
              └── references ── Design Tokens (CSS custom properties)
```

There are no circular dependencies. There are no lateral dependencies
between components. There are no upward dependencies from library to
consumer.

The token layer has no code dependencies at all. It is pure CSS with no
imports, no preprocessor, and no runtime.

The base layer depends on `lit`, which is declared as a package dependency
and externalized at build time. The consumer's bundler resolves `lit` from
their own `node_modules`. The library does not bundle Lit; it defers to
the consumer's version, ensuring a single copy in the final application
bundle.

### 8.7 Separation of Concerns

Each concern in the system is owned by exactly one layer:

| Concern                    | Owner                 | Not owned by              |
|----------------------------|-----------------------|---------------------------|
| Visual values              | Design Tokens         | Components, consumers     |
| Reactive rendering         | Base Component (Lit)  | Tokens, individual components |
| Component markup and logic | Individual Components | Base, tokens, consumers   |
| Framework binding          | Integration Layer     | Library code              |
| Theming decisions          | Consumer              | Library code              |
| Bundling and minification  | Consumer              | Library build             |

This table is enforced by architectural boundaries, not by convention.
Shadow DOM enforces style encapsulation. The `exports` map enforces module
boundaries. The `external` rollup configuration enforces dependency
externalization. The `var()` fallback pattern enforces token independence.

### 8.8 Scalability Path

The architecture accommodates growth along four dimensions without
structural modification:

**More components.** Each new component is an independent module added to
three registration points. Existing components are untouched. Build time
grows linearly, not combinatorially, because there are no cross-component
dependencies.

**More tokens.** New token categories (elevation, opacity, z-index,
motion curves) are added to the CSS file. Existing tokens are never
removed or renamed in a minor version. Components that do not reference
the new tokens are unaffected.

**More consumers.** Additional frameworks or rendering contexts (Svelte,
Angular, static HTML generators) require no library changes. If a
framework can render a DOM node and set attributes, it can consume
the library.

**More contributors.** The single-file-per-component model means
contributors work in isolation. Two engineers adding two different
components produce no merge conflicts. The file-per-component convention
eliminates shared mutable state in the source tree.

## 9. Component Architecture Strategy

This section explains the reasoning behind each technical decision in the
component model. It addresses what was chosen, what was rejected, and why
the tradeoffs favor the chosen approach given the system's constraints.

### 9.1 Why Web Components

The decision to use Web Components is not a technology preference. It is a
direct consequence of the system's primary constraint: components must work
in React, Vue, and native HTML from a single codebase without per-framework
wrappers.

Only two approaches satisfy this constraint. The first is to author
components three times — once per framework — and synchronize their APIs
manually. This triples the maintenance burden, introduces drift between
implementations, and defeats the purpose of a shared system. The second is
to author components against the browser's native component model, which
every framework already supports through standard DOM operations.

Web Components are that native model. Custom elements are part of the HTML
specification. Every browser ships them. Every framework renders them.
There is no polyfill requirement for any browser released in the past five
years. The API surface — `customElements.define`, Shadow DOM, slots,
attributes, properties, events — is governed by a standards body, not by
a library maintainer's release cycle.

**What was considered and rejected:**

*Framework-specific libraries with multi-target compilation* (e.g., Mitosis,
Stencil in framework-output mode). These tools compile a single source to
multiple framework targets. In practice, the compiled output is difficult
to debug, the generated code carries framework-version-specific assumptions,
and the tool itself becomes a critical dependency with its own upgrade and
compatibility cycle. The system would depend not only on the target
frameworks but also on the compilation tool's understanding of each
framework's internals.

*Headless UI libraries* (e.g., Radix Primitives, Headless UI). These
provide behavior without rendering, leaving markup and styling to the
consumer. They are framework-specific by design — Radix targets React,
Headless UI targets React and Vue separately. They solve a different
problem (unstyled behavior primitives within a framework) than this system
solves (styled, self-contained components across frameworks).

*Vanilla JavaScript classes without Shadow DOM.* Custom elements without
Shadow DOM avoid encapsulation complexity but lose style isolation. In a
design system consumed across multiple applications with varying global
stylesheets, CSS Modules conventions, and utility-class frameworks, style
leakage is not a theoretical risk — it is a certainty. Shadow DOM is the
only browser-native mechanism that provides deterministic style isolation.

### 9.2 Why Lit

Lit is a thin authoring layer over the Web Components standard. The
decision to use Lit instead of authoring raw custom elements is a
productivity and consistency choice, not an architectural dependency.

Raw custom elements require manual lifecycle management, manual DOM
updates in response to property changes, manual attribute-to-property
synchronization, and imperative CSS construction. These tasks are
mechanical, repetitive, and error-prone at scale. They do not contribute
to component quality; they detract from it by occupying authoring attention
that should be spent on the component's actual behavior and presentation.

Lit addresses this by providing four capabilities:

1. **Reactive properties.** Declaring a property with `@property()` gives
   it automatic observation, type coercion, attribute reflection, and
   re-render triggering. Without Lit, each of these behaviors requires
   manual implementation in `attributeChangedCallback` and
   `observedAttributes`.

2. **Declarative templates.** Lit's `html` tagged template literal
   provides efficient DOM updates through its template diffing engine.
   Without Lit, the component author chooses between full `innerHTML`
   replacement (expensive, destroys state) or manual `createElement` /
   `appendChild` calls (verbose, fragile).

3. **Scoped styles.** Lit's `css` tagged template and constructable
   stylesheet adoption ensure styles are parsed once and shared across
   instances. Without Lit, the author manually creates and adopts
   stylesheets in the shadow root.

4. **Decorator-based registration.** `@customElement('ui-button')` is a
   single-line registration. Without Lit, the author writes
   `customElements.define('ui-button', UiButton)` separately and ensures
   it executes exactly once.

**What Lit is not.** Lit is not a framework. It does not provide routing,
state management, dependency injection, or application-level lifecycle. It
compiles away to standard DOM operations. A Lit component's runtime behavior
is indistinguishable from a hand-written custom element. The browser's
developer tools show a custom element with a shadow root, not a Lit
component.

**Exit cost.** If Lit is abandoned by its maintainers or superseded by a
better tool, the migration path is mechanical: replace `LitElement` with a
base class that provides the same four capabilities, or replace it with raw
custom element authoring. The component's public API (tag name, properties,
attributes, events, slots, parts) does not change. No consumer is affected.

**What was considered and rejected:**

*Stencil.* Stencil is a compiler, not a library. It introduces a build
step that transforms a custom JSX-like syntax into Web Components. It
bundles its own runtime, manages its own lazy-loading strategy, and
generates output that is difficult to read or debug. The compilation model
adds a layer of indirection between what the author writes and what the
browser executes. For a system that values transparency and debuggability,
this indirection is a cost without proportional benefit.

*FAST Element (Microsoft).* FAST provides a capable Web Component base
class with a different design philosophy — more opinionated about template
syntax, heavier runtime, tighter coupling to the FAST design system
ecosystem. Lit has a larger community, more extensive documentation, and
broader adoption in the Web Components ecosystem. The technical capabilities
are comparable; the ecosystem factors favor Lit.

*No library (raw HTMLElement).* Viable but slow. The overhead of manual
property observation, manual rendering, and manual style management does
not scale to tens of components. The first two or three components are
straightforward; by the tenth, the boilerplate dominates the authoring
experience. Lit eliminates this boilerplate without introducing abstraction
that obscures the underlying standard.

### 9.3 Shadow DOM Decision

Every component in the system uses Shadow DOM. This is a firm architectural
decision, not a default that was left unexamined.

**What Shadow DOM provides:**

*Style encapsulation.* Styles defined inside the shadow root do not leak
out. Global styles defined by the consumer do not leak in. A component's
visual presentation is deterministic regardless of what CSS the consuming
application loads. This is the foundational guarantee that makes a design
system reliable across applications. Without it, a component that looks
correct in Application A may break in Application B because Application B
has a CSS reset that overrides `button` elements, or a utility class
framework that applies `display: flex` to all `div` elements.

*DOM encapsulation.* The component's internal structure is hidden from
`document.querySelector` and from the consumer's JavaScript. Consumers
interact with the component through its public interface (properties,
attributes, events, slots, parts), not by reaching into its internals.
This boundary allows the component author to refactor internal markup
without breaking consumers.

*Slot-based composition.* Shadow DOM's `<slot>` mechanism provides content
projection without the consumer needing to know the component's internal
structure. The consumer provides content; the component decides where and
how to render it.

**What Shadow DOM costs:**

*Global style inheritance is blocked.* Consumer-defined font families,
base font sizes, and color schemes do not inherit into the shadow root
unless the component explicitly opts in (via `inherit` or CSS custom
properties). The system addresses this by using `font-family: inherit`
on key elements and by consuming design tokens via CSS custom properties,
which do penetrate shadow boundaries.

*Form association is non-trivial.* Shadow DOM isolates form controls from
their parent `<form>`. Native form participation requires the
`ElementInternals` API. This is a known cost, accepted in the MVP and
addressed in the postponed items (P-7 in section 7).

*`::part()` is the only external styling escape hatch.* Consumers cannot
use descendant selectors to style shadow internals. They must use
`::part(name)` on elements the component explicitly exposes. This is
intentional: it forces the component author to make deliberate decisions
about which internal elements are styleable, and it prevents consumers
from depending on internal markup structure.

**Why not Light DOM.** Some Web Component libraries offer a light DOM
rendering mode where the component's template renders into the main
document tree instead of a shadow root. This recovers global style
inheritance and simplifies form association. However, it abandons the
style isolation guarantee. A design system without style isolation
cannot promise visual consistency across consuming applications. The
entire value proposition of the system depends on components looking and
behaving the same regardless of context. Light DOM rendering undermines
this promise.

### 9.4 Property-to-Attribute Mapping Strategy

Every public property on every component is reflected as an HTML attribute.
This is a universal rule, not a per-property decision.

**Why reflect everything.** Reflection ensures that the component's state
is always inspectable in markup. Browser developer tools show the current
attribute values in the Elements panel. CSS attribute selectors
(`[variant="primary"]`, `[disabled]`) can be used for external styling
via `::part()` or host selectors. Server-rendered HTML can pre-set
component state. Automated testing tools can assert against attribute
values without invoking JavaScript.

The alternative — properties that are settable only via JavaScript — creates
an asymmetry between the attribute API and the property API. Some state is
visible in markup; some is not. Consumer code must know which is which. This
asymmetry is a common source of bugs in Web Component libraries and a
frequent point of confusion for developers accustomed to HTML's attribute-
driven model.

**Naming convention.** Properties use camelCase in JavaScript and kebab-case
in HTML attributes, following the platform convention. Lit handles this
mapping automatically. Single-word properties (variant, size, disabled) are
identical in both forms. Multi-word properties, should they arise, follow
the standard conversion (e.g., `maxLength` in JavaScript becomes
`maxlength` in HTML).

**Type strategy.** Properties use constrained union types rather than open
strings. A variant is `'primary' | 'success' | 'danger' | 'neutral'`, not
`string`. This provides compile-time validation for TypeScript consumers,
autocompletion in IDEs, and self-documenting APIs. At the HTML level,
attributes are always strings; Lit's type coercion converts attribute values
to the declared property type.

**Boolean attributes.** Boolean properties follow the HTML convention: the
presence of the attribute means `true`, absence means `false`. The attribute
value is irrelevant. `<ui-button disabled>` and
`<ui-button disabled="disabled">` and `<ui-button disabled="">` are all
equivalent. Lit's `type: Boolean` declaration enforces this convention
automatically.

### 9.5 Event Emission Strategy

Components communicate outward exclusively through DOM custom events. They
never call consumer callbacks, never modify consumer state, and never
dispatch to a shared event bus.

**Configuration.** Every custom event is dispatched with two flags:

- `bubbles: true` — the event propagates up the DOM tree, allowing
  ancestors to listen. This is essential for delegation patterns and for
  frameworks that attach listeners on parent elements.
- `composed: true` — the event crosses the shadow DOM boundary. Without
  this flag, the event would be trapped inside the shadow root, invisible
  to any listener attached outside the component.

These two flags are non-negotiable for every event in the system. An event
that does not bubble and compose is an event that cannot be observed by
the consumer in all framework contexts. The combination ensures that
events behave identically whether the listener is attached in native HTML,
in a Vue template, or via a React ref.

**Naming convention.** Event names are prefixed with `ui-` (e.g.,
`ui-close`). The prefix serves three purposes:

1. It avoids collision with native DOM events (`close`, `change`, `input`).
   Name collision with native events causes subtle, hard-to-diagnose bugs
   where the framework handles the event with native-event semantics
   instead of custom-event semantics.
2. It makes the event's origin identifiable in debugging tools. A developer
   seeing `ui-close` in the event log knows immediately that it originated
   from the design system, not from the browser or from application code.
3. It establishes a namespace that scales. As the component count grows,
   the prefix ensures all system events are visually and programmatically
   grouped.

**No event detail in the MVP.** Current events carry no `detail` payload.
The event itself is the signal; the component's properties (accessible via
`event.target`) carry the state. If future components require event data
(e.g., a select component emitting the selected value), the `detail`
property of CustomEvent is the standard mechanism. Introducing `detail`
later is additive and non-breaking.

**Framework interoperability of events:**

*Native HTML.* `addEventListener('ui-close', handler)` on the element or
any ancestor.

*Vue 3.* `@ui-close="handler"` in the template. Vue attaches a native
event listener when the element is recognized as a custom element (via
`isCustomElement`). No adapter, no `.native` modifier, no special syntax.

*React 18.* React 18 does not forward `onUiClose` or any non-standard
event prop to custom elements. The consumer attaches the listener via a
ref and `addEventListener` in a `useEffect`. This is a known friction
point, documented in the library's consumer guidance.

*React 19+.* React 19 resolves this limitation. Event handler props on
custom elements are forwarded as native event listeners. The ref-based
workaround becomes unnecessary. The library makes no React-version-specific
accommodation; the improvement comes entirely from React's side.

### 9.6 API Consistency Strategy

As the component surface grows, consumers must be able to predict the API
of a new component based on their experience with existing components.
Predictability reduces learning cost, reduces documentation dependency,
and reduces integration errors.

The following rules govern API design across all components:

**Rule 1: Variants are the primary visual differentiator.** Every component
that has visual variants exposes them through a `variant` property. The
variant names are drawn from a shared semantic vocabulary: `primary`,
`success`, `warning`, `danger`, `neutral`. Not every component supports
every variant, but the names that are supported are always from this set.
A consumer never encounters `type="error"` on one component and
`variant="danger"` on another for the same semantic concept.

**Rule 2: Sizes use the same scale.** Components that support size
variation use `small`, `medium`, `large`. Not `sm`, `md`, `lg`. Not `s`,
`m`, `l`. Not `compact`, `default`, `comfortable`. The scale is fixed
and the names are shared.

**Rule 3: Boolean properties are named as adjectives.** `disabled`,
`closable`, `open`. Not `isDisabled`, `canClose`, `isOpen`. The adjective
form matches HTML's attribute convention (`<button disabled>`,
`<dialog open>`) and avoids the redundancy of `is-` prefixes that add
no information.

**Rule 4: Events describe what happened, not what should happen.** An
event named `ui-close` means "the user initiated closure." It does not
mean "the component requests that the consumer close it." The component
manages its own open/closed state. The event is informational, allowing
the consumer to react (e.g., log, animate a parent, update application
state) but not required for the component to function.

**Rule 5: Slots follow a predictable pattern.** Every component has a
default slot for primary content. Named slots, when present, use
descriptive nouns: `icon`, `prefix`, `suffix`, `header`, `footer`. Slot
names are never verbs and never abbreviated.

**Rule 6: CSS parts mirror internal structure.** Every component exposes
a `base` part on its outermost internal element. Additional parts use
the BEM-like naming of the internal class structure: `close-button`,
`accent`, `body`. Part names are stable across versions; renaming a part
is a breaking change.

### 9.7 Long-Term Maintainability

The decisions described above are evaluated not only for their immediate
utility but for their behavior over years of maintenance, contributor
turnover, and framework evolution.

**Lit as a thin dependency.** Lit adds approximately 5 kB (minified,
gzipped) to the consumer's bundle, shared across all components. It
tracks the Web Components standard closely and has committed to backward
compatibility within major versions. It is maintained by Google's Chrome
team, the same team that implements the Web Components specifications in
the browser. The risk of Lit diverging from the standard it wraps is low.

**Standards-aligned API surface.** Every public API concept — attributes,
properties, events, slots, parts — is a Web Components standard feature,
not a Lit invention. If Lit were removed tomorrow, the public API would
remain identical. Only the internal authoring ergonomics would change.
This means the library's contract with consumers is backed by a W3C
specification, not by a library's semver policy.

**No framework-version coupling.** The library does not import React, Vue,
or any framework. It does not test against framework internals. It does
not version-lock to a specific React or Vue release. When React 19 improves
custom element support, the library benefits automatically. When Vue 4 is
released, the library continues to work unless Vue breaks its DOM rendering
contract, which would break all Web Components, not just this library.

**Predictable upgrade path.** Because the public API is defined by the DOM
standard, breaking changes originate from only two sources: intentional API
redesign (a component's property set changes) or standard evolution (the
Web Components specification changes). The first is within the maintainer's
control and governed by semver. The second is historically slow and
backward-compatible — the Web Components v1 specification has been stable
since 2018.

**Contributor onboarding.** A new contributor needs to know three things:
the Web Components standard, the Lit API, and the conventions described
in this section. There is no proprietary framework to learn, no custom
build plugin to understand, and no internal abstraction layer to navigate.
The distance between the source code and the runtime behavior is minimal.

## 10. Design Token Strategy

Design tokens are the vocabulary through which the system expresses visual
decisions. They are the only mechanism for communicating design intent from
the token author to the component author to the consuming application. This
section defines how tokens are structured, named, consumed, overridden, and
evolved.

### 10.1 Token Categorization

The token system is organized into three tiers. Each tier has a distinct
purpose, a distinct audience, and a distinct rate of change. The tiers are
ordered from most stable to most volatile.

**Tier 1 — Primitive tokens.**

Primitive tokens are raw values with no semantic meaning attached. They
describe *what* a value is, not *what it is for*. A primitive token names
a color by its hue family and its position on a lightness scale. It names
a spacing value by its position on a size scale. It names a radius by its
relative magnitude.

Examples of primitive token concepts: "the 500-weight blue," "the medium
radius," "the large spacing step," "the small font size."

Primitive tokens are the foundation. They change only when the entire
visual palette changes — a rebrand, a new color system, a revised type
scale. In a stable system, primitive tokens change less than once per year.

**Tier 2 — Semantic tokens.**

Semantic tokens assign meaning to primitive values. They describe *what a
value is for*, not what it is. A semantic token says "this is the primary
action color," not "this is blue-500." It says "this is the danger
feedback background," not "this is red-50."

The mapping from semantic to primitive is where design decisions live. The
decision that "primary means blue" and "danger means red" is encoded in the
semantic layer, not in the component layer. A component references "the
primary color at the 500 weight"; it does not reference "blue."

Semantic tokens change when design intent changes without the palette
changing. For example, if the brand evolves to use purple instead of blue
for primary actions, the semantic mapping changes — the primitive palette
does not. Components are unaffected because they reference semantic names.

**Tier 3 — Component-level tokens.**

Component-level tokens scope a design decision to a single component. They
exist for cases where a component needs a value that does not generalize to
the rest of the system. A dialog's overlay opacity, a tooltip's arrow size,
a badge's minimum width — these are decisions that belong to one component
and should not pollute the global namespace.

Component-level tokens are the most volatile tier. They change whenever the
component's design changes. They are scoped by name to the component they
serve and are not intended for cross-component reuse.

**MVP implementation and evolution path.**

The MVP collapses Tier 1 and Tier 2 into a single layer. The current
tokens use semantic names (`--my-color-primary-500`) but carry their
primitive values directly. There is no separate primitive file declaring
"blue-500 is #2563eb" and a semantic file declaring "primary-500 maps to
blue-500." This is intentional. Two tiers are premature when the system
has one color palette and no theming variants.

The two-tier split becomes necessary when any of the following occur: the
system supports multiple complete themes (light and dark), the system needs
to output tokens for non-CSS platforms (iOS, Android), or the design team
wants to maintain primitive and semantic mappings as separate authoring
concerns. At that point, the token file splits into a primitive source and
a semantic mapping, processed by a build tool. The CSS output — the
property names and their values — remains the same. No component changes.
No consumer changes.

Tier 3 component-level tokens are introduced per-component as needed.
They do not exist in the MVP because neither Button nor Alert requires a
value that escapes the existing semantic categories.

### 10.2 Naming Conventions

Token names follow a rigid structure: `--my-{category}-{name}-{modifier}`.
Each segment has a fixed vocabulary and a fixed position.

**Prefix: `--my-`.**
Every token begins with the system prefix. This prefix isolates the design
system's namespace from the consumer's custom properties, from third-party
libraries, and from browser-defined properties. The prefix is short to
minimize verbosity in component CSS, and it is consistent across all
categories.

**Category segment.**
The category identifies the type of value: `color`, `spacing`, `radius`,
`font-size`, `transition`. This segment groups tokens logically in
developer tools, in documentation, and in autocomplete results. A developer
typing `--my-color-` sees all color tokens. A developer typing `--my-spacing-`
sees all spacing tokens. The category names are fixed; introducing a new
category (e.g., `elevation`, `opacity`, `z-index`) follows the same pattern.

**Name segment.**
The name identifies the semantic role or scale position. For colors, this is
the semantic family: `primary`, `success`, `warning`, `danger`, `neutral`.
For spacing and typography, this is the scale position: `xs`, `sm`, `md`,
`lg`, `xl`. For radius and transition, this is also a scale position.

**Modifier segment.**
The modifier refines the name. For colors, this is the lightness weight:
`50`, `100`, `500`, `600`, `700`. The weights follow the convention
established by Material Design and adopted by Tailwind CSS: lower numbers
are lighter, higher numbers are darker, and `500` is the base weight. Not
all weights need to exist for every color family; only the weights that
components actually consume are defined.

**Examples of the naming structure:**

| Token                       | Category | Name    | Modifier | Meaning                        |
|-----------------------------|----------|---------|----------|--------------------------------|
| `--my-color-primary-500`    | color    | primary | 500      | Base primary action color      |
| `--my-color-danger-50`      | color    | danger  | 50       | Lightest danger background     |
| `--my-spacing-lg`           | spacing  | lg      | —        | Large spacing step (16px)      |
| `--my-radius-md`            | radius   | md      | —        | Medium border radius (4px)     |
| `--my-font-size-sm`         | font-size| sm      | —        | Small font size (14px)         |
| `--my-transition-fast`      | transition| fast   | —        | Fast transition duration (150ms)|

**Rules that prevent naming drift:**

- New tokens must match the `--my-{category}-{name}-{modifier}` structure.
  No token is defined outside this structure regardless of how convenient a
  shortcut might seem.
- Category names are singular nouns, never plural: `color`, not `colors`;
  `spacing`, not `spaces`.
- Modifier values within a category use a consistent format. Color weights
  are numeric. Scale positions are t-shirt sizes. The two formats are not
  mixed within a category.
- Abbreviations are used only when the abbreviation is more recognizable
  than the full word within the development community: `sm` over `small`
  for scale positions (following widespread convention), but `primary` over
  `pri` for semantic names (because `pri` is ambiguous).

### 10.3 Token Consumption Inside Shadow DOM

CSS custom properties are the only styling mechanism in CSS that penetrates
the shadow DOM boundary. This is not a workaround or a side effect — it is
the platform's intentional design. The CSS specification defines custom
properties as inherited properties, and inherited properties cross shadow
boundaries by design.

This property makes CSS custom properties the natural channel for
communicating design values from the document (where the consumer controls
the environment) into the shadow root (where the component controls the
presentation).

**How it works in practice.** The consumer loads `tokens.css`, which
declares properties on `:root`. The document's `:root` is the `<html>`
element — the ancestor of all DOM nodes, including shadow roots. When a
component's shadow CSS references `var(--my-color-primary-500)`, the
browser resolves the value by walking up the inheritance chain from the
shadow root to the host element to the document tree, ultimately reaching
`:root` where the value is defined. This resolution happens at render time,
not at compile time, which is why runtime overrides work immediately without
rebuilding anything.

**The fallback contract.** Every `var()` reference in component CSS includes
a second argument: the fallback value. This fallback is the same value that
the token would resolve to if `tokens.css` were loaded. The fallback exists
so that components render correctly in two scenarios: the consumer forgets
to load the token file, or the component is used in an environment where
loading an external stylesheet is impractical (e.g., an embedded widget, a
third-party context). The fallback is a resilience mechanism, not an
alternative theming path. The authoritative values are always in the token
file.

**Why not CSS `@import` inside shadow roots.** An alternative approach is
to import the token stylesheet directly inside each component's shadow CSS.
This eliminates the fallback requirement and guarantees tokens are always
present. However, it creates a tight coupling between the component and the
token file path. It prevents the consumer from choosing when and how to
load tokens. It duplicates the stylesheet parse for every component
instance in browsers that do not cache constructable stylesheets across
shadow roots. And it removes the consumer's ability to *not* load the
default tokens and instead provide a fully custom set. The `var()`-with-
fallback approach preserves consumer autonomy while maintaining visual
correctness in all scenarios.

### 10.4 Theming Approach

Theming is the act of overriding token values to change the visual
presentation of components without modifying their source. The system
supports theming at three levels of granularity, all using the same
mechanism: CSS custom property redeclaration.

**Global theming.** The consumer redeclares tokens on `:root`. Every
component in the application picks up the new values. This is how an
organization applies its brand colors to the entire system.

**Scoped theming.** The consumer redeclares tokens on a container element.
Components inside that container pick up the new values; components outside
are unaffected. This is how a page section, a modal, or an embedded context
receives a different visual treatment without affecting the rest of the
application.

**Instance theming.** The consumer redeclares tokens on a specific
component's host element. Only that instance picks up the new values. This
is the most granular level and is typically used for one-off adjustments,
not for systematic theming.

**No JavaScript theming API.** The system does not provide a `setTheme()`
method, a theme provider component, a context object, or a configuration
file. Theming is done in CSS because the token system is CSS. Adding a
JavaScript theming layer would create a second source of truth for visual
values, introduce a dependency on JavaScript execution for rendering, and
require framework-specific implementations of the theme distribution
mechanism. CSS custom property redeclaration avoids all of these costs. It
works in static HTML, in Vue, in React, and in frameworks that do not yet
exist, because it is a CSS feature, not a JavaScript feature.

**Theme precedence.** When the same token is declared at multiple levels,
CSS specificity and cascade order govern which value wins. A declaration on
the host element overrides a declaration on a parent container, which
overrides a declaration on `:root`. This is standard CSS behavior and
requires no custom resolution logic.

### 10.5 Future Dark Mode Strategy

The MVP does not include a dark mode theme. This is a non-goal (NG series,
section 6). However, the architecture is designed so that dark mode can be
introduced without structural changes to the token system or to any
component.

**How dark mode will work.** A dark mode theme is a redeclaration of the
token set — the same property names with different values. The primitive
palette inverts: light backgrounds become dark, dark text becomes light,
accent colors shift to variants with higher contrast against dark
surfaces. The semantic names remain unchanged. `--my-color-primary-500`
still means "the base primary color" — its value changes, but its meaning
does not. Components reference the semantic name; they are unaware of
whether that name currently resolves to a light or dark value.

**Activation mechanism.** Dark mode is activated by applying the
redeclared token set to a scope. Three activation patterns are viable,
and the choice is the consumer's:

1. *Media query.* The token file includes a `@media (prefers-color-scheme:
   dark)` block that redeclares tokens. Dark mode activates automatically
   based on the user's operating system preference. No JavaScript is
   involved.

2. *Class-based toggle.* A `.dark` class on `<html>` or a container
   element triggers a selector-based redeclaration. This allows
   JavaScript-controlled switching independent of the OS preference.

3. *Separate stylesheet.* A second token file (`tokens-dark.css`) replaces
   the default token file entirely. This is the simplest model for
   applications that want full control over when and how the dark theme is
   loaded.

All three patterns use the same mechanism: CSS custom property
redeclaration. No component knows which pattern the consumer chose. No
component detects light or dark mode. No component applies conditional
styles based on a theme name. The component's CSS references a token name;
the resolved value changes based on the cascade context. This is the same
theming mechanism described in section 10.4, applied to a specific use
case.

**What the system must not do.** The system must not embed theme-switching
logic inside components. A component must never contain a `@media
(prefers-color-scheme: dark)` rule in its shadow CSS. If it did, the
consumer would lose the ability to control theme activation — the
component would switch independently based on the OS preference, ignoring
the consumer's chosen activation mechanism. Theme control belongs to the
token layer and to the consumer. Components are theme consumers, not theme
arbiters.

### 10.6 Avoiding Token-Component Tight Coupling

The token system and the component system must remain independently
evolvable. A change to the token palette must not require changes to
component CSS. A new component must not require new tokens unless it
introduces a genuinely novel visual concept. The following principles
enforce this separation.

**Principle 1: Components reference tokens by semantic name, never by
value.**

A component's CSS never contains a raw color hex code, a raw pixel value,
or a raw duration — except as the fallback argument in a `var()` call. The
primary expression is always the token reference. This means that when the
token value changes (because the consumer overrides it, or because the
system ships a new default palette), the component automatically reflects
the new value. No component rebuild. No component modification.

**Principle 2: Components do not own tokens.**

No token is "the button's color" or "the alert's padding." Tokens are
system-level values that components share. `--my-color-primary-500` is used
by Button for its filled background, by Alert for its accent bar, and
potentially by future components for links, badges, or active states. If a
component needs a value that is genuinely unique to itself (e.g., a
tooltip's arrow offset), it defines a component-level token in its own
namespace (e.g., `--my-tooltip-arrow-size`). System-level tokens are never
narrowed to serve a single component.

**Principle 3: The token set is additive.**

New tokens are added; existing tokens are never removed or renamed within
a major version. A component that referenced `--my-spacing-md` in version
0.1 can rely on that token existing in version 0.9. If a token becomes
obsolete, it is deprecated with a documented migration path and removed
only in the next major version. This guarantee allows components and
consumers to upgrade the token file independently of component upgrades.

**Principle 4: Fallback values are a mirror, not an alternative.**

The fallback value in every `var()` call is identical to the token's
default value. It is never a different value chosen for the "no tokens
loaded" scenario. The fallbacks are not a second theme. They are a
reliability mechanism. If a contributor updates a token's default value
in the token file, they must update the corresponding fallback in every
component that references it. This is a maintenance cost, and it is
accepted deliberately. The alternative — omitting fallbacks — creates a
hard dependency on the token file and produces invisible, unstyled
components when the file fails to load.

**Principle 5: Token granularity matches the decision, not the
component.**

Tokens exist at the granularity of the design decision they represent.
If the same spacing value is used for button padding, alert padding, and
card padding, there is one `--my-spacing-md` token, not three component-
specific tokens. Duplicating a value under component-specific names
creates the illusion of independence where none exists — changing "button
padding" without changing "alert padding" requires understanding that
they were the same value to begin with. A single token makes the
relationship explicit.

Conversely, if two values happen to be numerically identical today but
represent different decisions (e.g., the focus ring width and the border
width are both 2px, but for different reasons), they are separate tokens.
Merging them under one name creates a false coupling — changing one would
unintentionally change the other.

**The test for tight coupling.** If a token rename would require editing
a component file, the component is coupled to the token name — this is
correct and intentional. If a token *value* change would require editing
a component file, the component is coupled to the token value — this is
a defect. Components must be value-agnostic. They declare which token they
consume; they never declare what value that token should hold.
