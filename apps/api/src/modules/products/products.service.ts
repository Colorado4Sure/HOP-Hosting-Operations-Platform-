import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import { Prisma } from "@prisma/client";

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  // â”€â”€â”€ Product Groups â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

  async listProductGroups() {
    return this.prisma.productGroup.findMany({ orderBy: { sortOrder: "asc" } });
  }

  async createProductGroup(data: {
    name: string;
    headline?: string;
    description?: string;
    isVisible?: boolean;
    sortOrder?: number;
  }) {
    return this.prisma.productGroup.create({ data });
  }

  async updateProductGroup(
    id: string,
    data: Partial<{
      name: string;
      headline: string;
      description: string;
      isVisible: boolean;
      sortOrder: number;
    }>,
  ) {
    return this.prisma.productGroup.update({ where: { id }, data });
  }

  async deleteProductGroup(id: string) {
    return this.prisma.productGroup.delete({ where: { id } });
  }

  // â”€â”€â”€ Products â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

  async listProducts(params: {
    page?: number;
    perPage?: number;
    status?: string;
    groupId?: string;
    search?: string;
  }) {
    const page = Math.max(1, parseInt(String(params.page ?? 1), 10) || 1);
    const perPage = Math.max(1, parseInt(String(params.perPage ?? 25), 10) || 25);
    const { status, groupId, search } = params;
    const skip = (page - 1) * perPage;

    const where: Prisma.ProductWhereInput = {
      ...(status ? { status: status as any } : {}),
      ...(groupId ? { groups: { some: { id: groupId } } } : {}),
      ...(search
        ? { name: { contains: search, mode: "insensitive" as const } }
        : {}),
    };

    const [data, total] = await Promise.all([
      this.prisma.product.findMany({
        where,
        include: {
          groups: true,
          pricing: true,
          configurableOptions: { include: { values: true } },
        },
        orderBy: { createdAt: "desc" },
        skip,
        take: perPage,
      }),
      this.prisma.product.count({ where }),
    ]);

    return {
      data,
      meta: {
        total,
        page,
        perPage,
        totalPages: Math.ceil(total / perPage),
        hasPreviousPage: page > 1,
        hasNextPage: page < Math.ceil(total / perPage),
      },
    };
  }

  async getProduct(id: string) {
    const product = await this.prisma.product.findUnique({
      where: { id },
      include: {
        groups: true,
        pricing: true,
        configurableOptions: { include: { values: true } },
      },
    });
    if (!product) throw new NotFoundException(`Product ${id} not found`);
    return product;
  }

  async createProduct(data: {
    groupIds?: string[];
    name: string;
    description?: string;
    type?: string;
    status?: string;
    moduleType?: string;
    moduleSettings?: Record<string, unknown>;
    stockEnabled?: boolean;
    stockLevel?: number;
    pricing?: {
      billingCycle: string;
      currency: string;
      price: number;
      setupFee?: number;
    }[];
    configurableOptions?: any[];
  }) {
    const { pricing, configurableOptions, groupIds, ...productData } = data;

    const product = await this.prisma.product.create({
      data: {
        ...productData,
        ...(groupIds?.length ? { groups: { connect: groupIds.map((id) => ({ id })) } } : {}),
        ...(pricing ? { pricing: { create: pricing } } : {}),
        ...(configurableOptions
          ? {
              configurableOptions: {
                create: configurableOptions.map((opt: any) => ({
                  ...opt,
                  values: opt.values ? { create: opt.values } : undefined,
                })),
              },
            }
          : {}),
      } as any,
      include: {
        groups: true,
        pricing: true,
        configurableOptions: { include: { values: true } },
      },
    });

    return product;
  }

  async updateProduct(
    id: string,
    data: Partial<{
      groupIds: string[];
      name: string;
      description: string;
      type: string;
      status: string;
      moduleType: string;
      moduleSettings: Record<string, unknown>;
      stockEnabled: boolean;
      stockLevel: number;
    }>,
  ) {
    const { groupIds, ...rest } = data;
    return this.prisma.product.update({
      where: { id },
      data: {
        ...rest,
        ...(groupIds !== undefined
          ? { groups: { set: groupIds.map((gid) => ({ id: gid })) } }
          : {}),
      } as any,
      include: { groups: true, pricing: true },
    });
  }

  async deleteProduct(id: string) {
    return this.prisma.product.update({
      where: { id },
      data: { status: "Inactive" },
    });
  }

  // â”€â”€â”€ Pricing â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

  async addPricing(
    productId: string,
    data: {
      billingCycle: string;
      currency: string;
      price: number;
      setupFee?: number;
    },
  ) {
    return this.prisma.productPricing.create({ data: { ...data, productId } as any });
  }

  async updatePricing(
    id: string,
    data: Partial<{
      billingCycle: string;
      currency: string;
      price: number;
      setupFee: number;
    }>,
  ) {
    return this.prisma.productPricing.update({ where: { id }, data: data as any });
  }

  async removePricing(id: string) {
    return this.prisma.productPricing.delete({ where: { id } });
  }

  // â”€â”€â”€ Addons â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

  async listAddons(params: { page?: number; perPage?: number }) {
    const { page: _page, perPage: _perPage } = params;
    const page = Math.max(1, parseInt(String(_page ?? 1), 10) || 1);
    const perPage = Math.max(1, parseInt(String(_perPage ?? 25), 10) || 25);
    const skip = (Math.max(1, Number.isFinite(+page) ? +page : 1) - 1) * Math.max(1, Number.isFinite(+perPage) ? +perPage : 25);

    const [data, total] = await Promise.all([
      this.prisma.productAddon.findMany({
        include: { pricing: true },
        orderBy: { createdAt: "desc" },
        skip,
        take: perPage,
      }),
      this.prisma.productAddon.count(),
    ]);

    return {
      data,
      meta: {
        total,
        page,
        perPage,
        totalPages: Math.ceil(total / perPage),
        hasPreviousPage: page > 1,
        hasNextPage: page < Math.ceil(total / perPage),
      },
    };
  }

  async createAddon(data: {
    productId?: string;
    name: string;
    description?: string;
    isRecurring?: boolean;
    pricing?: any[];
  }) {
    const { pricing, ...addonData } = data;
    return this.prisma.productAddon.create({
      data: {
        ...addonData,
        ...(pricing ? { pricing: { create: pricing } } : {}),
      },
      include: { pricing: true },
    });
  }
}
