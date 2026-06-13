# Performance Optimization Report

## Baseline Measurements

### Interaction A: Sort countries

- **Commit duration**: 3s
- **Render duration**: 1780.1ms
- **Screenshot**: ![screenshot](screenshots\baseline\change-year.PNG)

### Interaction B: Search countries

- **Commit duration**: 1.9s
- **Render duration**: 105.6ms
- **Screenshot**: ![screenshot](screenshots\baseline\search-countries.PNG)

### Interaction C: Change year

- **Commit duration**: 3.9s
- **Render duration**: 139.8ms
- **Screenshot**: ![screenshot](screenshots\baseline\sort-countries.PNG)

### Interaction D: Toggle column

- **Commit duration**: 1.4s
- **Render duration**: 129.7ms
- **Screenshot**: ![screenshot](screenshots\baseline\toggle-cement.PNG)

## Optimized Measurements

### Interaction A: Sort countries

- **Commit duration**: 5.6s
- **Render duration**: 2229.5ms
- **Screenshot**: ![screenshot](screenshots\optimized\sort-countries.PNG)

### Interaction B: Search countries

- **Commit duration**: 5.9s
- **Render duration**: 47.7ms
- **Screenshot**: ![screenshot](screenshots\optimized\search-countries.PNG)

### Interaction C: Change year

- **Commit duration**: 2.7s
- **Render duration**: 136.8ms
- **Screenshot**: ![screenshot](screenshots\optimized\change-year.PNG)

### Interaction D: Toggle column

- **Commit duration**: 1.6s
- **Render duration**: 45.6ms
- **Screenshot**: ![screenshot](screenshots\optimized\toggle-column.PNG)

## Summary of Improvements

| Interaction      | Baseline (ms) | Optimized (ms) | Improvement |
| ---------------- | ------------- | -------------- | ----------- |
| Sort countries   | 1780          | 2229.5         | -20.16%     |
| Search countries | 105.6         | 47.7           | 121.38%     |
| Change year      | 139.8         | 136.8          | 2.21%       |
| Toggle column    | 129           | 45.6           | 182.89%     |
| **Average**      | **538.6**     | **614.9**      | **-12.38%** |
