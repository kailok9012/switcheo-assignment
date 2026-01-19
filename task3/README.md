A. Type & Prop Issues
    1. `WalletBalance` interface missing `blockchain` property.  
    2. `prices` object is not typed explicitly.  
    3. `getPriority` uses `any`, which defeats TypeScript type safety.

B. Filtering / Sorting Logic
    1. `lhsPriority` is undefined in the filter callback; should be `balancePriority`.  
    2. Filter logic includes balances with `amount <= 0`, likely unintended.  
    3. Multiple iterations over balances (filter → sort → map → map) is inefficient.

C. Sorting Anti-pattern
    1. Comparator missing `return 0` for equal priority → unstable sort.  
    2. `getPriority` is called repeatedly during sort → wasteful computation.

D. useMemo Dependency
    - `prices` included in `useMemo` dependencies unnecessarily → triggers extra recomputation.

E. Unused Mapping / Derived Data
    - `formattedBalances` is computed but never used for rendering.

F. Mapping Rows / Rendering Anti-patterns
    1. `usdValue` computed inside render → minor recomputation.  
    2. Using array `index` as React `key` → unstable key.
