import java.util.Scanner;

public class ShippingCalculatorTh {
    
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        
        System.out.println("=== ระบบคำนวณค่าจัดส่งสินค้า ===");
        
        System.out.print("กรุณาป้อนน้ำหนักสินค้า (กิโลกรัม): ");
        double weight = scanner.nextDouble();
        
        System.out.print("ปลายทางอยู่ในกรุงเทพฯ และปริมณฑลหรือไม่? (y/n): ");
        String isBangkok = scanner.next();
        boolean isLocal = isBangkok.equalsIgnoreCase("y");
        
        System.out.print("เลือกใช้บริการด่วนหรือไม่? (y/n): ");
        String expressChoice = scanner.next();
        boolean isExpress = expressChoice.equalsIgnoreCase("y");
        
        System.out.print("เป็นสมาชิก VIP หรือไม่? (y/n): ");
        String vipChoice = scanner.next();
        boolean isVip = vipChoice.equalsIgnoreCase("y");
        
        double shippingCost = calculateShippingCost(weight, isLocal, isExpress, isVip);
        
        System.out.println("\n=== สรุปรายละเอียดค่าจัดส่ง ===");
        System.out.println("น้ำหนักสินค้า: " + weight + " กิโลกรัม");
        System.out.println("ปลายทาง: " + (isLocal ? "กรุงเทพฯ และปริมณฑล" : "ต่างจังหวัด"));
        System.out.println("บริการด่วน: " + (isExpress ? "ใช่ (+30 บาท)" : "ไม่ใช่"));
        System.out.println("สถานะ VIP: " + (isVip ? "ใช่ (-20%)" : "ไม่ใช่"));
        System.out.printf("ค่าจัดส่งรวม: %.2f บาท%n", shippingCost);
        
        scanner.close();
    }
    
    public static double calculateShippingCost(double weight, boolean isLocal, boolean isExpress, boolean isVip) {
        double baseCost = 0;
        
        // Calculate base cost based on destination and weight
        if (isLocal) {
            // Bangkok & Metropolitan Area
            if (weight <= 1) {
                baseCost = 40;
            } else if (weight <= 3) {
                baseCost = 60;
            } else if (weight <= 5) {
                baseCost = 80;
            } else {
                baseCost = 100;
            }
        } else {
            // Other provinces
            if (weight <= 1) {
                baseCost = 60;
            } else if (weight <= 3) {
                baseCost = 90;
            } else if (weight <= 5) {
                baseCost = 120;
            } else {
                baseCost = 150;
            }
        }
        
        // Add express service fee if applicable
        if (isExpress) {
            baseCost += 30;
        }
        
        // Apply VIP discount if applicable
        if (isVip) {
            baseCost = baseCost * 0.8; // 20% discount means paying 80%
        }
        
        return baseCost;
    }
}