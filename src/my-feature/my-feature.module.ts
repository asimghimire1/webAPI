import { Module } from "@nestjs/common";
import { MyFeatureController } from "./my-feature.contoller.js";
import { MyFeatureService } from "./my-feature.service.js";

@Module({
  controllers: [MyFeatureController],
  providers: [MyFeatureService],
})

export class MyFeatureModule {}