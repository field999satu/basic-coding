# Shipping Calculator Flowchart and Pseudocode

## Flowchart

```mermaid
flowchart TD
    A[Start] --> B[Initialize Scanner]
    B --> C[Display welcome message]
    C --> D[Input weight in kg]
    D --> E[Input destination type - Bangkok/local Y/N]
    E --> F[Input express service Y/N]
    F --> G[Input VIP status Y/N]
    G --> H{Check if local destination}
    H -->|Yes| I{Check weight <= 1kg}
    H -->|No| J{Check weight <= 1kg}
    I -->|Yes| K[Base cost = 40]
    I -->|No| L{Check weight <= 3kg}
    L -->|Yes| M[Base cost = 60]
    L -->|No| N{Check weight <= 5kg}
    N -->|Yes| O[Base cost = 80]
    N -->|No| P[Base cost = 100]
    J -->|Yes| Q[Base cost = 60]
    J -->|No| R{Check weight <= 3kg}
    R -->|Yes| S[Base cost = 90]
    R -->|No| T{Check weight <= 5kg}
    T -->|Yes| U[Base cost = 120]
    T -->|No| V[Base cost = 150]
    K --> W{Check if express service}
    M --> W
    O --> W
    P --> W
    Q --> W
    S --> W
    U --> W
    V --> W
    W -->|Yes| X[Add 30 to base cost]
    W -->|No| Y[Keep base cost]
    X --> Z{Check if VIP}
    Y --> Z
    Z -->|Yes| AA[Multiply cost by 0.8]
    Z -->|No| AB[Keep cost]
    AA --> AC[Display shipping cost breakdown]
    AB --> AC
    AC --> AD[Close scanner]
    AD --> AE[End]
```

## Pseudocode

```
BEGIN ShippingCalculator
    INITIALIZE Scanner input
    
    PRINT "=== ระบบคำนวณค่าจัดส่งสินค้า ==="
    
    INPUT weight
    INPUT isLocal (y/n)
    INPUT isExpress (y/n)
    INPUT isVip (y/n)
    
    IF isLocal THEN
        IF weight <= 1 THEN
            baseCost = 40
        ELSE IF weight <= 3 THEN
            baseCost = 60
        ELSE IF weight <= 5 THEN
            baseCost = 80
        ELSE
            baseCost = 100
        END IF
    ELSE
        IF weight <= 1 THEN
            baseCost = 60
        ELSE IF weight <= 3 THEN
            baseCost = 90
        ELSE IF weight <= 5 THEN
            baseCost = 120
        ELSE
            baseCost = 150
        END IF
    END IF
    
    IF isExpress THEN
        baseCost = baseCost + 30
    END IF
    
    IF isVip THEN
        baseCost = baseCost * 0.8
    END IF
    
    PRINT "=== สรุปรายละเอียดค่าจัดส่ง ==="
    PRINT "น้ำหนักสินค้า: " + weight + " กิโลกรัม"
    PRINT "ปลายทาง: " + IF(isLocal, "กรุงเทพฯ และปริมณฑล", "ต่างจังหวัด")
    PRINT "บริการด่วน: " + IF(isExpress, "ใช่ (+30 บาท)", "ไม่ใช่")
    PRINT "สถานะ VIP: " + IF(isVip, "ใช่ (-20%)", "ไม่ใช่")
    PRINT "ค่าจัดส่งรวม: " + baseCost + " บาท"
    
    CLOSE scanner
END ShippingCalculator

FUNCTION calculateShippingCost(weight, isLocal, isExpress, isVip)
    SET baseCost = 0
    
    IF isLocal THEN
        IF weight <= 1 THEN
            baseCost = 40
        ELSE IF weight <= 3 THEN
            baseCost = 60
        ELSE IF weight <= 5 THEN
            baseCost = 80
        ELSE
            baseCost = 100
        END IF
    ELSE
        IF weight <= 1 THEN
            baseCost = 60
        ELSE IF weight <= 3 THEN
            baseCost = 90
        ELSE IF weight <= 5 THEN
            baseCost = 120
        ELSE
            baseCost = 150
        END IF
    END IF
    
    IF isExpress THEN
        baseCost = baseCost + 30
    END IF
    
    IF isVip THEN
        baseCost = baseCost * 0.8
    END IF
    
    RETURN baseCost
END FUNCTION
```