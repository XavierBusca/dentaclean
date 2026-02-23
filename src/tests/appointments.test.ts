import { describe, it, expect } from "vitest";
import { appointmentCreateSchema } from "@/lib/validation";

describe("appointment validation", () => {
  it("accepts valid payload", () => {
    const res = appointmentCreateSchema.safeParse({
      fullName: "Juan Pérez",
      phone: "+34 600 000 000",
      email: "juan@test.com",
      service: "Limpieza dental",
      preferredDate: "martes tarde",
      message: "Dolor leve"
    });
    expect(res.success).toBe(true);
  });

  it("rejects too short name", () => {
    const res = appointmentCreateSchema.safeParse({
      fullName: "J",
      phone: "123456",
      service: "Limpieza"
    });
    expect(res.success).toBe(false);
  });
});