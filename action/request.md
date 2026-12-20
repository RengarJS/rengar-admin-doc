# 请求

## 项目示例 API

项目示例接口对接真实的后端服务，后端基于 FastAPI 开发。

- [后端仓库](https://github.com/RengarJS/rengar-admin-python)
- [接口文档](https://s.apifox.cn/36fc3c88-5719-4a7d-a34b-b7c89d4d1c11)（密码为 `rengar-admin`，可能不定期更新）

## request 封装

`packages/axios/index.ts` 提供请求基类 `BaseHttpClient`。各个 UI 版本均在 `src/api/request.ts` 中继承它，实现适用于示例后端的拦截器。

- 请求拦截器从 Auth Store 获取 token，加上 `Authorization: Bearer ...`，并记录发起请求时的路由完整路径。
- 响应拦截器根据后端业务码判断成功（示例为 `000000`）并返回 `response.data.data`。
- HTTP 401 或业务码 `401` 会取消所有请求、清除登录信息并跳转登录页。
- 其它失败通过 `window.$message.error` 提示，并返回 rejected Promise。

接入你自己的后端时，主要修改 `initializeRequestInterceptor` 和 `initializeResponseInterceptor`，以及相关的 DTO、VO 类型。

请求实例还提供 `get<T>()`、`post<T>()`、`request<T>()`、`upload<T>()` 和 `cancelAll()`。其中 `upload` 将文件及额外字段包装为 FormData，`cancelAll` 取消当前实例中正在进行的请求。

## 定义接口

项目接口通常放在 `src/api/`，请求和响应类型放在 `typings/app/api.d.ts`。以登录接口为例。

```ts
import { baseHttp } from '@/api/request'

export function authLoginApi(data: Api.Auth.LoginDTO) {
  return baseHttp.request<Api.Auth.LoginVO>({
    url: '/auth/login',
    method: 'POST',
    data,
  })
}
```

调用示例可参考 `src/stores/modules/auth.ts`。

## 开发环境代理

在 `env/.env.development` 中设置后端地址和代理开关。

```dotenv
VITE_API_URL=https://api.example.com
VITE_HTTP_PROXY=Y
```

`src/utils/service.ts` 的 `createServiceConfig` 维护服务地址及代理前缀。`build/proxy/index.ts` 在开发环境为每个服务生成 Vite 代理配置，默认前缀为 `/proxy-default`。

```ts
export function getServiceBaseUrl(key: ServiceKey, env: ImportMetaEnv) {
  const service = getServiceConfig(key, env)
  return env.DEV && env.VITE_HTTP_PROXY === 'Y'
    ? service.proxyPattern
    : service.url
}
```

生产构建请求实际 API 地址，生产环境的代理需要由后端网关或 Web 服务器另外配置。

## 多个后端 API

1. 在各模式的 `env/.env.*` 中加入第二个后端地址，例如

   ```dotenv
   VITE_API_OTHER_URL=https://other-api.example.com
   ```

2. 在 `typings/common/env.d.ts` 的 `ImportMetaEnv` 中加入 `readonly VITE_API_OTHER_URL: string`。
3. 在 `src/utils/service.ts` 扩展服务配置，保留原有 default 服务。

   ```ts
   type ServiceKey = 'default' | 'other'

   export function createServiceConfig(env: ImportMetaEnv): ServiceConfig[] {
     return [
       {
         key: 'default',
         url: env.VITE_API_URL,
         proxyPattern: '/proxy-default',
       },
       {
         key: 'other',
         url: env.VITE_API_OTHER_URL,
         proxyPattern: '/proxy-other',
       },
     ]
   }
   ```

4. 如果两个服务遵循相同的接口规范，可在 `src/api/request.ts` 中复用现有 `HttpClient`，导出第二个实例。

   ```ts
   export const otherHttp = new HttpClient({
     baseURL: getServiceBaseUrl('other', import.meta.env),
     timeout: 1000 * 10,
   })
   ```

   如果接口规范不同，可以新建请求类，继承 `BaseHttpClient` 并实现相应的拦截器。

5. 在接口模块使用对应的请求实例。

   ```ts
   import { otherHttp } from '@/api/request'

   export function getOtherData() {
     return otherHttp.request<string[]>({
       url: '/data',
       method: 'GET',
     })
   }
   ```
